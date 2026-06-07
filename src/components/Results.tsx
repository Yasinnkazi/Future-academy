import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Trophy, Star, Users, Award } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { icon: Users, value: 500, suffix: '+', label: 'Students Enrolled' },
  { icon: Award, value: 95, suffix: '%', label: 'Pass Percentage' },
  { icon: Star, value: 50, suffix: '+', label: 'Top Scorers' },
  { icon: Trophy, value: 8, suffix: ' Years', label: 'Of Excellence' },
]

const toppers = [
  { name: 'Priya Sharma', percentage: '96.8%', exam: 'SSC Board 2025', rank: '1st in Govandi' },
  { name: 'Rohit Patil', percentage: '94.2%', exam: 'HSC Science 2025', rank: 'Biology Topper' },
  { name: 'Sneha Gupta', percentage: '92.5%', exam: 'JEE Mains 2025', rank: 'Qualified Advanced' },
  { name: 'Aryan Khan', percentage: '91.0%', exam: 'NEET 2025', rank: 'State Merit' },
]

const stories = [
  { name: 'Neha Joshi', score: 'SSC 95.2% → 1st Gen Graduate', quote: 'Future Academy gave me the confidence to dream bigger than my circumstances.' },
  { name: 'Vikas Yadav', score: 'HSC 89% → Engineering at VJTI', quote: 'The regular tests and personalized attention made all the difference in my preparation.' },
]

export default function Results() {
  const sectionRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const counted = useRef(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.result-card')
      if (cards) {
        gsap.fromTo(
          [...cards],
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
          }
        )
      }

      const statCards = statsRef.current?.querySelectorAll('.stat-card')
      if (statCards) {
        gsap.fromTo(
          [...statCards],
          { y: 30, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
          }
        )
      }

      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 80%',
        onEnter: () => {
          if (counted.current) return
          counted.current = true
          const counters = statsRef.current?.querySelectorAll('.counter')
          if (counters) {
            counters.forEach((el) => {
              const target = parseInt(el.getAttribute('data-target') || '0', 10)
              const obj = { val: 0 }
              gsap.to(obj, {
                val: target,
                duration: 2,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = target < 100 ? Math.round(obj.val).toString() : Math.floor(obj.val).toString()
                },
              })
            })
          }
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="results" ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">
            Our Achievements
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Results That{' '}
            <span className="text-brand-600">Speak</span>
          </h2>
        </div>

        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="stat-card bg-surface rounded-xl p-6 md:p-8 text-center border border-gray-100">
                <div className="w-11 h-11 rounded-lg bg-brand-50 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5 text-brand-600" />
                </div>
                <div className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-600 mb-1">
                  <span className="counter" data-target={stat.value}>0</span>
                  {stat.suffix}
                </div>
                <p className="font-body text-xs md:text-sm text-dark/50 font-medium">{stat.label}</p>
              </div>
            )
          })}
        </div>

        <div className="mb-16">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-dark mb-8 text-center">
            Top Performers
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {toppers.map((t) => (
              <div key={t.name} className="result-card bg-surface rounded-xl p-6 border border-gray-100 text-center hover:shadow-sm transition-shadow duration-500">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-heading font-bold text-dark text-base">{t.name}</h4>
                <p className="font-heading text-xl font-extrabold text-brand-600 my-1">{t.percentage}</p>
                <p className="font-body text-xs text-dark/50">{t.exam}</p>
                <p className="font-body text-xs text-accent-500 font-semibold mt-1">{t.rank}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-dark mb-8 text-center">
            Success Stories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto">
            {stories.map((s) => (
              <div key={s.name} className="result-card bg-surface rounded-xl p-6 md:p-8 border border-gray-100">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-heading font-bold text-sm">
                    {s.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-heading font-bold text-dark text-sm">{s.name}</p>
                    <p className="font-body text-xs text-brand-600 font-semibold">{s.score}</p>
                  </div>
                </div>
                <p className="font-body text-sm text-dark/60 leading-relaxed italic">&ldquo;{s.quote}&rdquo;</p>
                <div className="flex gap-0.5 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
