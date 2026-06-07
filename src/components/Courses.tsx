import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { BookOpen, FlaskConical, BarChart3, Atom, HeartPulse, Target, Clock, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const programs: { icon: LucideIcon; title: string; desc: string; highlights: string[]; color: string }[] = [
  { icon: BookOpen, title: 'SSC (8th–10th)', desc: 'Master the Maharashtra Board syllabus with conceptual clarity, exam strategy, and regular assessments.', highlights: ['English & Semi-English medium', 'Weekly progress tests', 'Doubt-clearing sessions', 'Board exam preparation'], color: 'from-blue-500 to-blue-700' },
  { icon: FlaskConical, title: 'HSC Science', desc: 'In-depth Physics, Chemistry, Biology & Mathematics for Class 11–12 Science students aiming for top scores.', highlights: ['PCB & PCMB streams', 'Lab sessions', 'Mock board exams', 'Competitive exam exposure'], color: 'from-emerald-500 to-emerald-700' },
  { icon: BarChart3, title: 'HSC Commerce', desc: 'Accountancy, Economics, Business Studies & Maths — tailored for Commerce stream excellence.', highlights: ['Practical application focus', 'Case study method', 'Career guidance', 'University preparation'], color: 'from-amber-500 to-amber-700' },
  { icon: Atom, title: 'JEE Foundation', desc: 'Early preparation for JEE Main & Advanced with strong conceptual foundation from Class 8 onwards.', highlights: ['Advanced problem-solving', 'Physics + Chemistry + Maths', 'Mock JEE pattern tests', 'Rank improvement strategy'], color: 'from-purple-500 to-purple-700' },
  { icon: HeartPulse, title: 'NEET Foundation', desc: 'Focused NEET training covering Biology, Physics & Chemistry with regular mock tests and performance analysis.', highlights: ['Biology emphasis', 'Diagram-based learning', '10,000+ practice questions', 'Previous year paper analysis'], color: 'from-rose-500 to-rose-700' },
]

export default function Courses() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.course-card')
      if (cards) {
        gsap.fromTo([...cards], { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        })
      }

      const badges = sectionRef.current?.querySelectorAll('.course-badge')
      if (badges) {
        gsap.fromTo([...badges], { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, stagger: 0.12, delay: 0.5, ease: 'back.out(2)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="courses" ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Our Programs</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Courses We <span className="text-brand-600">Offer</span>
          </h2>
          <p className="font-body text-base text-dark/50 max-w-xl mx-auto mt-4 leading-relaxed">
            Choose the right academic path. Every program is designed to build confidence, clarity, and exam readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {programs.map((p) => {
            const Icon = p.icon
            return (
              <div key={p.title} className="course-card group relative bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:border-brand-200/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-5 shadow-sm`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-bold text-xl text-dark mb-2 group-hover:text-brand-600 transition-colors duration-300">{p.title}</h3>
                <p className="font-body text-sm text-dark/50 leading-relaxed mb-4">{p.desc}</p>
                <div className="space-y-2">
                  {p.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0" />
                      <span className="font-body text-xs text-dark/40">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto course-badge">
          {[
            { icon: Users, label: '25–30 per batch' },
            { icon: Clock, label: 'Mon–Sat classes' },
            { icon: Target, label: '100% syllabus coverage' },
            { icon: BookOpen, label: 'Free study material' },
          ].map((b) => {
            const BI = b.icon
            return (
              <div key={b.label} className="flex items-center justify-center gap-2 bg-surface rounded-xl py-3 px-4 border border-gray-100">
                <BI className="w-4 h-4 text-brand-600 shrink-0" />
                <span className="font-body text-xs text-dark/60 font-medium">{b.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
