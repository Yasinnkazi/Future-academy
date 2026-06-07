import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  { name: 'Uma Kadali', type: 'Student — SSC 2025', quote: 'Sir at Future Academy is such a good teacher. He made me better till I became the best. The way they explain complex topics in simple words is amazing. Thank you for everything!', rating: 5 },
  { name: 'Manoj Jadhav', type: 'Parent of Siddhi Jadhav (HSC Commerce)', quote: 'One of the best teaching methods I have seen. The teachers are very affected and supportive. Prince sir personally supports every student and motivates them to stay on the right path.', rating: 5 },
  { name: 'Student Success Story', type: 'SSC Board 2025', quote: 'I joined Future Academy for Class 10 and within months my confidence grew tremendously. The regular tests, feedback, and encouragement helped me improve continuously. Scored 92% in my boards.', rating: 5 },
  { name: 'Parent Feedback', type: 'Parent of HSC Science Student', quote: 'My child has been at Future Academy for two years now. The progress is remarkable. Regular parent-teacher meetings and detailed progress reports keep us informed every step of the way.', rating: 5 },
  { name: 'Student Success Story', type: 'JEE Foundation 2025', quote: 'The foundation program at Future Academy gave me a huge advantage. Concepts were taught from the ground up and the problem-solving approach was systematic. I cleared JEE Advanced with a good rank.', rating: 5 },
  { name: 'Parent Feedback', type: 'Parent of NEET Aspirant', quote: 'The personalized attention and regular mock tests helped my daughter improve her NEET score significantly. The Biology faculty is exceptional. We are very grateful for the support.', rating: 5 },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const [startIdx, setStartIdx] = useState(0)
  const visibleCount = typeof window !== 'undefined' && window.innerWidth >= 768 ? 3 : 1

  const next = () => setStartIdx((prev) => Math.min(prev + 1, testimonials.length - visibleCount))
  const prev = () => setStartIdx((prev) => Math.max(prev - 1, 0))

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.testimonial-header', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power4.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-28 px-5 md:px-10 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="testimonial-header text-center mb-12 md:mb-14">
          <p className="font-body text-[10px] md:text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Testimonials</p>
          <h2 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-dark">
            What Parents & Students <span className="text-brand-600">Say</span>
          </h2>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="flex gap-4 md:gap-6 overflow-hidden">
            {testimonials.slice(startIdx, startIdx + visibleCount).map((t, i) => (
              <div key={`${t.name}-${startIdx}-${i}`} className="min-w-[100%] md:min-w-[calc(33.333%-16px)] bg-surface rounded-xl md:rounded-2xl p-5 md:p-8 border border-gray-100 shrink-0">
                <Quote className="w-6 h-6 md:w-8 md:h-8 text-brand-200 mb-2 md:mb-3" />
                <p className="font-body text-xs md:text-base text-dark/60 leading-relaxed italic mb-4 md:mb-5">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-heading font-bold text-[10px] md:text-sm shrink-0">
                    {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-heading font-bold text-dark text-xs md:text-sm">{t.name}</p>
                    <p className="font-body text-[10px] md:text-xs text-dark/40">{t.type}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mt-2 md:mt-3">
                  {[...Array(t.rating)].map((_, j) => (<Star key={j} className="w-3 h-3 md:w-3.5 md:h-3.5 fill-amber-400 text-amber-400" />))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3 mt-6 md:mt-8">
            <button onClick={prev} disabled={startIdx === 0} className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-50 hover:border-brand-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
              <ChevronLeft className="w-3.5 h-3.5 md:w-4 md:h-4 text-dark/60" />
            </button>
            <span className="font-body text-[10px] md:text-xs text-dark/40">{startIdx + 1}–{Math.min(startIdx + visibleCount, testimonials.length)} of {testimonials.length}</span>
            <button onClick={next} disabled={startIdx >= testimonials.length - visibleCount} className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-brand-50 hover:border-brand-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
              <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-dark/60" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
