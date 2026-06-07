import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ShieldCheck, TrendingUp, BadgeCheck, BookHeart, Users, Clock } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const reasons: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: ShieldCheck, title: 'Proven Track Record', desc: '10+ years of helping students achieve 90%+ in board exams and qualify competitive exams with top ranks.' },
  { icon: TrendingUp, title: 'Consistent Results', desc: 'Year after year, our students outperform. 95% pass percentage with regular toppers in SSC & HSC.' },
  { icon: BadgeCheck, title: 'Qualified Faculty', desc: 'Every teacher is a subject expert with years of experience. Continuous training ensures modern teaching methods.' },
  { icon: BookHeart, title: 'Holistic Development', desc: 'Beyond textbooks — we focus on confidence, discipline, time management, and exam temperament.' },
  { icon: Users, title: 'Small Batch Sizes', desc: 'Maximum 30 students per batch ensures your child gets the attention they deserve.' },
  { icon: Clock, title: 'Transparent Reporting', desc: 'Monthly progress reports with detailed analysis. You will always know exactly how your child is performing.' },
]

export default function WhyParentsTrust() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.parent-trust-card')
      if (cards) {
        gsap.fromTo([...cards], { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Peace of Mind</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Why Parents Trust <span className="text-brand-600">Future Academy</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {reasons.map((r) => {
            const Icon = r.icon
            return (
              <div key={r.title} className="parent-trust-card bg-surface rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-brand-100 transition-all duration-500 hover:shadow-md">
                <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-brand-600" />
                </div>
                <h3 className="font-heading font-bold text-lg text-dark mb-2">{r.title}</h3>
                <p className="font-body text-sm text-dark/50 leading-relaxed">{r.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
