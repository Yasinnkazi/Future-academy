import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { MessageCircle, Target, ClipboardCheck, TrendingUp, Trophy } from 'lucide-react'

const steps = [
  { icon: MessageCircle, title: 'Free Counseling', desc: 'Understand student goals, assess strengths, and recommend the right academic path at no cost.' },
  { icon: Target, title: 'Personalized Guidance', desc: 'Custom study plans for each student based on their learning pace, strengths, and improvement areas.' },
  { icon: ClipboardCheck, title: 'Regular Testing', desc: 'Weekly class tests, monthly assessments, and full-length mock exams to build exam readiness.' },
  { icon: TrendingUp, title: 'Performance Tracking', desc: 'Detailed progress reports shared with parents every month. Transparent tracking of every student.' },
  { icon: Trophy, title: 'Exam Success', desc: 'Proven methodology that has helped hundreds of students achieve top scores in board exams and competitive tests.' },
]

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.timeline-item')
      if (items) {
        gsap.fromTo(
          [...items],
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
          }
        )
      }

      if (lineRef.current) {
        gsap.fromTo(lineRef.current, { scaleY: 0 }, {
          scaleY: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
          transformOrigin: 'top center',
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">
            Our Process
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Why Choose{' '}
            <span className="text-brand-600">Future Academy</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <div ref={lineRef} className="absolute left-6 md:left-8 top-2 bottom-2 w-0.5 bg-brand-200 scale-y-0" />

          <div className="space-y-8 md:space-y-10">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={step.title} className="timeline-item relative flex gap-5 md:gap-8">
                  <div className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-xl bg-brand-600 flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-accent-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                      {i + 1}
                    </span>
                  </div>
                  <div className="pt-1">
                    <h3 className="font-heading font-bold text-lg md:text-xl text-dark mb-1">{step.title}</h3>
                    <p className="font-body text-sm md:text-base text-dark/60 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
