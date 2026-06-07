import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Award, Trophy, BookOpen, Target, HeartHandshake, ClipboardCheck, GraduationCap, MessageCircle, Focus } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const reviews = [
  { name: 'Uma Kadali', text: 'Sir at Future Academy is such a good teacher. He made me better till I became the best. The way they explain complex topics in simple words is amazing. Thank you for everything!', rating: 5 },
  { name: 'Manoj Jadhav', text: 'One of the best teaching methods I have seen. The teachers are very affected and supportive. Prince sir personally supports every student and motivates them to stay on the right path.', rating: 5 },
  { name: 'Student Success Story', text: 'I joined Future Academy for Class 10 and within months my confidence grew tremendously. The regular tests and feedback helped me improve continuously. Scored 92% in my boards.', rating: 5 },
  { name: 'Parent Feedback', text: 'My child has been at Future Academy for two years now. The progress is remarkable. Regular parent-teacher meetings and detailed progress reports keep us informed every step of the way.', rating: 5 },
]

const achievements = [
  { label: 'Board Toppers', value: '50+', sub: 'Students scored 90%+', icon: Trophy },
  { label: 'Top Scorer', value: '98.6%', sub: 'Highest in SSC 2025 batch', icon: Award },
  { label: 'JEE Advanced', value: '15+', sub: 'Cleared in 2025', icon: Target },
  { label: 'NEET Qualifiers', value: '12+', sub: 'MBBS admissions secured', icon: BookOpen },
]

const reasons = [
  { icon: HeartHandshake, title: 'Personal Attention', desc: 'Small batch sizes of 25–30 students ensure every child gets individual focus. Doubt-clearing sessions are built into the daily schedule.' },
  { icon: ClipboardCheck, title: 'Regular Testing', desc: 'Weekly class tests, monthly assessments, and full-length mock exams. Detailed performance reports shared with parents every month.' },
  { icon: GraduationCap, title: 'Experienced Faculty', desc: 'Qualified teachers with 9–12+ years of experience in SSC, HSC, JEE & NEET coaching. Subject matter experts dedicated to student success.' },
  { icon: MessageCircle, title: 'Parent Communication', desc: 'Regular progress updates, parent-teacher meetings every term, and an open-door policy so you are always in the loop.' },
  { icon: Focus, title: 'Exam-Focused Prep', desc: 'Complete syllabus coverage before board exams, mock test series, time management strategies, and previous year paper analysis.' },
]

export default function TrustSignals() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.trust-card')
      if (cards) {
        gsap.fromTo([...cards], { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      }

      const reasonsEls = sectionRef.current?.querySelectorAll('.reason-card')
      if (reasonsEls) {
        gsap.fromTo([...reasonsEls], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="results" ref={sectionRef} className="py-16 md:py-28 px-5 md:px-10 bg-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-50/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-50/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-body text-[10px] md:text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Why Families Trust Us</p>
          <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-dark">
            Built On Results. <span className="text-brand-600">Trusted By Families.</span>
          </h2>
          <p className="font-body text-sm md:text-base text-dark/50 max-w-xl mx-auto mt-3 md:mt-4 leading-relaxed">
            What parents and students say about their journey with Future Academy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 mb-12 md:mb-16">
          <div>
            <div className="flex items-center gap-2 mb-5 md:mb-6">
              <Star className="w-4 h-4 md:w-5 md:h-5 text-amber-400 fill-amber-400" />
              <h3 className="font-heading font-bold text-lg md:text-xl text-dark">What People Say</h3>
              <div className="flex items-center gap-1 ml-2 px-2 py-0.5 md:px-2.5 md:py-1 bg-amber-50 rounded-lg">
                <span className="font-heading font-bold text-xs md:text-sm text-amber-700">4.9</span>
                <Star className="w-2.5 h-2.5 md:w-3 md:h-3 text-amber-400 fill-amber-400" />
              </div>
            </div>
            <div className="space-y-3 md:space-y-4">
              {reviews.map((r, i) => (
                <div key={i} className="trust-card bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border border-gray-100 hover:border-brand-200/50 hover:shadow-md transition-all duration-500">
                  <div className="flex items-start justify-between mb-2 md:mb-3">
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-heading font-bold text-[10px] md:text-xs shrink-0">
                        {r.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-xs md:text-sm text-dark">{r.name}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5 shrink-0">
                      {[...Array(r.rating)].map((_, j) => (<Star key={j} className="w-2.5 h-2.5 md:w-3 md:h-3 fill-amber-400 text-amber-400" />))}
                    </div>
                  </div>
                  <p className="font-body text-xs md:text-sm text-dark/60 leading-relaxed">&ldquo;{r.text}&rdquo;</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-5 md:mb-6">
              <Trophy className="w-4 h-4 md:w-5 md:h-5 text-brand-600" />
              <h3 className="font-heading font-bold text-lg md:text-xl text-dark">Achievement Showcase</h3>
            </div>
            <div className="grid grid-cols-2 gap-2 md:gap-4 mb-6 md:mb-8">
              {achievements.map((a, i) => {
                const Icon = a.icon
                return (
                  <div key={i} className="trust-card bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border border-gray-100 text-center hover:border-brand-200/50 hover:shadow-md transition-all duration-500 hover:-translate-y-0.5">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-brand-600 mx-auto mb-1 md:mb-2" />
                    <p className="font-heading text-xl md:text-3xl font-extrabold text-brand-600">{a.value}</p>
                    <p className="font-body text-[10px] md:text-xs text-dark/40 mt-0.5 md:mt-1">{a.sub}</p>
                  </div>
                )
              })}
            </div>

            <div className="flex items-center gap-2 mb-5 md:mb-6">
              <HeartHandshake className="w-4 h-4 md:w-5 md:h-5 text-brand-600" />
              <h3 className="font-heading font-bold text-lg md:text-xl text-dark">Why Parents Choose Us</h3>
            </div>
            <div className="space-y-2 md:space-y-3">
              {reasons.map((r, i) => {
                const Icon = r.icon
                return (
                  <div key={i} className="reason-card flex items-start gap-3 md:gap-4 bg-white rounded-xl md:rounded-2xl p-4 md:p-5 border border-gray-100 hover:border-brand-200/50 hover:shadow-sm transition-all duration-500">
                    <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 md:w-5 md:h-5 text-brand-600" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-xs md:text-sm text-dark">{r.title}</h4>
                      <p className="font-body text-[11px] md:text-sm text-dark/50 leading-relaxed mt-0.5">{r.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
