import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Trophy, GraduationCap, Award, Star, ThumbsUp, BookOpen } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { icon: GraduationCap, value: 500, suffix: '+', label: 'Students Enrolled', sub: 'Since 2018' },
  { icon: Trophy, value: 95, suffix: '%', label: 'Pass Percentage', sub: 'SSC & HSC Combined' },
  { icon: Star, value: 50, suffix: '+', label: 'Top Scorers', sub: '90%+ in Board Exams' },
  { icon: ThumbsUp, value: 15, suffix: '+', label: 'Qualified Teachers', sub: 'Subject Matter Experts' },
  { icon: Award, value: 10, suffix: '+', label: 'Years of Excellence', sub: 'Trusted Since 2018' },
  { icon: BookOpen, value: 100, suffix: '%', label: 'Syllabus Coverage', sub: 'Before Board Exams' },
]

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null)
  const counted = useRef(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.stat-card')
      if (cards) {
        gsap.fromTo([...cards], { y: 30, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (counted.current) return
          counted.current = true
          const counters = sectionRef.current?.querySelectorAll('.stat-counter')
          if (counters) {
            counters.forEach((el) => {
              const target = parseInt(el.getAttribute('data-target') || '0', 10)
              const obj = { val: 0 }
              gsap.to(obj, {
                val: target,
                duration: 2.5,
                ease: 'power2.out',
                onUpdate: () => { el.textContent = Math.floor(obj.val).toString() },
              })
            })
          }
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.06)_0%,transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)', backgroundSize: '30px 30px' }} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-white/60 font-semibold mb-3">By the Numbers</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Our <span className="text-white/90">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {stats.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.label} className="stat-card bg-white/10 backdrop-blur-sm rounded-2xl p-5 md:p-6 text-center border border-white/10 hover:bg-white/15 transition-all duration-500">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="font-heading text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-0.5">
                  <span className="stat-counter" data-target={s.value}>0</span>{s.suffix}
                </div>
                <p className="font-body text-xs text-white/70 font-medium">{s.label}</p>
                <p className="font-body text-[10px] text-white/40 mt-0.5">{s.sub}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
