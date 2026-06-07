import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { GraduationCap, Award, BookOpen } from 'lucide-react'

const faculty = [
  {
    initials: '01',
    role: 'Senior Mathematics Faculty',
    qualifications: 'M.Sc Mathematics, B.Ed',
    subjects: 'Algebra, Geometry, Calculus',
    experience: '10+ years',
    badge: 'Board Examiner',
  },
  {
    initials: '02',
    role: 'Science Department Head',
    qualifications: 'Ph.D in Chemistry',
    subjects: 'Physics, Chemistry',
    experience: '12+ years',
    badge: 'Ph.D Guide',
  },
  {
    initials: '03',
    role: 'Biology & Life Sciences Faculty',
    qualifications: 'M.Sc Zoology, B.Ed',
    subjects: 'Biology, Biotechnology',
    experience: '9+ years',
    badge: 'NEET Expert',
  },
  {
    initials: '04',
    role: 'English & Languages Faculty',
    qualifications: 'M.A English, B.Ed, CTET Qualified',
    subjects: 'English Grammar, Literature, Communication',
    experience: '8+ years',
    badge: 'Soft Skills Trainer',
  },
]

export default function Faculty() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('.faculty-card')
      if (cards) {
        gsap.fromTo([...cards], { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-28 px-6 md:px-10 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-14">
          <p className="font-body text-[10px] md:text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Our Team</p>
          <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-dark">
            Meet the <span className="text-brand-600">Faculty</span>
          </h2>
          <p className="font-body text-sm md:text-base text-dark/50 max-w-xl mx-auto mt-3 leading-relaxed">
            Experienced educators dedicated to your child's academic success.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {faculty.map((f) => (
            <div key={f.initials} className="faculty-card bg-white rounded-2xl p-5 md:p-8 border border-gray-100 hover:border-brand-100 transition-all duration-500 hover:shadow-lg hover:-translate-y-1 text-center">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-sm">
                <span className="font-heading font-bold text-lg md:text-2xl text-white">F{f.initials}</span>
              </div>
              <div className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-600 font-body text-[10px] font-semibold mb-2 md:mb-3">
                {f.badge}
              </div>
              <h3 className="font-heading font-bold text-base md:text-lg text-dark">{f.role}</h3>

              <div className="space-y-2 text-left mt-3 md:mt-4">
                <div className="flex items-start gap-2">
                  <GraduationCap className="w-3.5 h-3.5 text-dark/30 shrink-0 mt-0.5" />
                  <span className="font-body text-xs md:text-sm text-dark/50">{f.qualifications}</span>
                </div>
                <div className="flex items-start gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-dark/30 shrink-0 mt-0.5" />
                  <span className="font-body text-xs md:text-sm text-dark/50">{f.subjects}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Award className="w-3.5 h-3.5 text-dark/30 shrink-0 mt-0.5" />
                  <span className="font-body text-xs md:text-sm text-dark/50">{f.experience} experience</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
