import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { Phone, Send } from 'lucide-react'

export default function Admission() {
  const sectionRef = useRef<HTMLElement>(null)
  const [formData, setFormData] = useState({ name: '', grade: '', phone: '', message: '' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      const children = sectionRef.current?.querySelectorAll('.cta-item')
      if (children) {
        gsap.fromTo([...children], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Hi Future Academy! I'm interested in admissions for ${formData.grade || 'my ward'}. Name: ${formData.name}, Phone: ${formData.phone}. ${formData.message}`
    window.open(`https://wa.me/918976718233?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <section id="admissions" ref={sectionRef} className="relative py-20 md:py-28 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.08)_0%,transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)', backgroundSize: '30px 30px' }} />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="cta-item mb-3">
            <span className="inline-block px-4 py-1.5 bg-white/10 rounded-full text-white/80 font-body text-xs tracking-wider uppercase font-semibold border border-white/10">
              Limited Batches — Enroll Now
            </span>
          </div>
          <div className="cta-item mb-3">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08]">
              Admissions Open
              <br />
              <span className="text-white/70">2026&ndash;27</span>
            </h2>
          </div>
          <div className="cta-item">
            <p className="font-body text-base md:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
              Give your child the academic edge. Book a free counseling session and discover the right academic path.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
          <div className="cta-item space-y-4">
            <a href="tel:8976718233" className="group block w-full py-5 px-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-all duration-500">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-body text-xs text-white/50 uppercase tracking-wider">Call Now</p>
                  <p className="font-heading font-bold text-lg text-white">8976718233</p>
                </div>
              </div>
            </a>
            <a href="https://wa.me/918976718233" target="_blank" rel="noopener noreferrer" className="group block w-full py-5 px-6 rounded-2xl bg-green-500/20 backdrop-blur-sm border border-green-400/20 hover:bg-green-500/30 transition-all duration-500">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/30 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                </div>
                <div className="text-left">
                  <p className="font-body text-xs text-white/50 uppercase tracking-wider">WhatsApp</p>
                  <p className="font-heading font-bold text-lg text-white">Chat Now</p>
                </div>
              </div>
            </a>
            <a href="tel:9222238280" className="block w-full py-4 px-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-500">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white/70" />
                </div>
                <div className="text-left">
                  <p className="font-body text-xs text-white/40">Alternate Number</p>
                  <p className="font-body text-sm font-semibold text-white/70">9222238280</p>
                </div>
              </div>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="cta-item bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-7 border border-white/10">
            <h3 className="font-heading font-bold text-lg text-white mb-4">Quick Enquiry</h3>
            <div className="space-y-3.5">
              <input
                type="text"
                placeholder="Student Name"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/30 font-body text-sm focus:outline-none focus:border-white/30 focus:bg-white/15 transition-all"
              />
              <select
                value={formData.grade}
                onChange={(e) => setFormData(prev => ({ ...prev, grade: e.target.value }))}
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white font-body text-sm focus:outline-none focus:border-white/30 focus:bg-white/15 transition-all"
              >
                <option value="" className="text-dark">Select Grade</option>
                <option value="SSC (8th–10th)" className="text-dark">SSC (8th–10th)</option>
                <option value="HSC Science" className="text-dark">HSC Science</option>
                <option value="HSC Commerce" className="text-dark">HSC Commerce</option>
                <option value="JEE Foundation" className="text-dark">JEE Foundation</option>
                <option value="NEET Foundation" className="text-dark">NEET Foundation</option>
              </select>
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/30 font-body text-sm focus:outline-none focus:border-white/30 focus:bg-white/15 transition-all"
              />
              <textarea
                placeholder="Your Message (optional)"
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/30 font-body text-sm focus:outline-none focus:border-white/30 focus:bg-white/15 transition-all resize-none"
              />
              <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white font-body text-sm font-bold hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
