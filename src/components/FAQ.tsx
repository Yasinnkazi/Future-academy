import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Plus, X } from 'lucide-react'

const faqs = [
  { q: 'What batches does Future Academy offer?', a: 'We offer batches for SSC (8th–10th), HSC Science (11th–12th), HSC Commerce (11th–12th), JEE Foundation (8th onwards), and NEET Foundation (8th onwards). Each batch has a maximum of 30 students.' },
  { q: 'What is the fee structure?', a: 'Our fees are affordable and designed for middle-class families. Please contact us at 8976718233 or 9222238280 for detailed fee information. We also offer installment payment options.' },
  { q: 'Do you provide free demo classes?', a: 'Yes, we offer free counseling and trial classes. You can book a free session to experience our teaching methodology before enrolling.' },
  { q: 'What is the class schedule?', a: 'Classes run Monday to Saturday, with multiple batches throughout the day (7:00 AM to 8:00 PM). Sunday batches are available for revision and extra help.' },
  { q: 'How do you track student progress?', a: 'We conduct weekly tests, monthly assessments, and full mock exams. Detailed performance reports are shared with parents every month via meetings and progress cards.' },
  { q: 'Is there any scholarship program?', a: 'Yes, we offer merit-based scholarships for students who demonstrate exceptional academic performance. Please speak to our counselor for details.' },
  { q: 'Do you provide JEE and NEET coaching separately?', a: 'Yes, we have dedicated JEE Foundation and NEET Foundation programs. While they cover the board syllabus thoroughly, they also include competitive exam-specific training.' },
  { q: 'What is the student-to-teacher ratio?', a: 'We maintain small batch sizes of 25–30 students per teacher to ensure personalized attention. Doubt-clearing sessions are held regularly.' },
  { q: 'Can parents meet teachers regularly?', a: 'Absolutely. We schedule parent-teacher meetings every month. Parents can also schedule individual meetings with any faculty member as needed.' },
  { q: 'Where is Future Academy located?', a: 'We are located at 1st Floor, Iqbal Azmi Hotel, Main Road, Beside Rehmani Hotel, Lotus Colony, Govandi, Mumbai – 400043. We are easily accessible from Mankhurd station and Shivaji Nagar.' },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.faq-item')
      if (items) {
        gsap.fromTo([...items], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-surface">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Got Questions?</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Frequently Asked <span className="text-brand-600">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item bg-white rounded-xl border border-gray-100 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-gray-50/50 transition-colors duration-200"
              >
                <span className="font-heading font-semibold text-sm md:text-base text-dark pr-4">{faq.q}</span>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${openIndex === i ? 'bg-brand-600 text-white' : 'bg-gray-100 text-dark/40'}`}>
                  {openIndex === i ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </div>
              </button>
              {openIndex === i && (
                <div className="px-5 md:px-6 pb-5 md:pb-6">
                  <p className="font-body text-sm text-dark/60 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
