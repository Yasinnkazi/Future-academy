import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { GraduationCap, ClipboardCheck, Monitor, HeartHandshake, ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const items: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: GraduationCap, title: 'Experienced Faculty', desc: 'Qualified teachers with 10+ years of experience in SSC, HSC, JEE & NEET coaching. Every teacher is a subject matter expert.' },
  { icon: ClipboardCheck, title: 'Regular Testing', desc: 'Weekly class tests, monthly assessments, and full-length mock exams. Detailed performance reports shared with parents every month.' },
  { icon: Monitor, title: 'Digital Learning', desc: 'Smart classrooms with digital projectors, recorded session access, online test series, and real-time progress tracking.' },
  { icon: HeartHandshake, title: 'Personal Attention', desc: 'Small batch sizes of 25–30 students ensure every child gets individual attention. Doubt-clearing sessions are built into the schedule.' },
]

export default function Trust() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.trust-card')
      if (cards) {
        gsap.fromTo([...cards],
          { y: 50, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.12, ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', toggleActions: 'play none none reverse' },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-200/50 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Why Parents Trust Us</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Built on <span className="text-brand-600">trust</span> and <span className="text-brand-600">results</span>
          </h2>
          <p className="font-body text-base text-dark/50 max-w-xl mx-auto mt-4 leading-relaxed">
            Every decision we make is designed to help your child succeed — in exams and in life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="trust-card group bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-brand-200/50 transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-5 group-hover:bg-brand-600 transition-colors duration-500">
                  <Icon className="w-5 h-5 text-brand-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="font-heading font-bold text-lg text-dark mb-2">{item.title}</h3>
                <p className="font-body text-sm text-dark/50 leading-relaxed">{item.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-brand-600 font-body text-xs font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-1 group-hover:translate-y-0">
                  Know More <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
