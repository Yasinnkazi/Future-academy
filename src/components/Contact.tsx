import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { MapPin, Phone, Clock, MessageCircle, Navigation, ArrowRight, ExternalLink } from 'lucide-react'

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.contact-item')
      if (items) {
        gsap.fromTo([...items], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-surface relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Get in Touch</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Contact <span className="text-brand-600">Us</span>
          </h2>
          <p className="font-body text-base text-dark/50 max-w-xl mx-auto mt-4">
            Visit us, call us, or book a free counseling session. We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          <div className="space-y-5">
            <div className="contact-item bg-white rounded-2xl p-6 md:p-8 border border-gray-100">
              <h3 className="font-heading font-bold text-xl text-dark mb-5">Future Academy</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0 group-hover:bg-brand-600 transition-colors duration-500">
                    <MapPin className="w-4 h-4 text-brand-600 group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-dark/40 uppercase tracking-wider font-medium">Address</p>
                    <p className="font-body text-sm text-dark/70 leading-relaxed">
                      1st Floor, Iqbal Azmi Hotel,<br />
                      Main Road, Beside Rehmani Hotel,<br />
                      Lotus Colony, Mumbai – 400043
                    </p>
                    <a
                      href="https://www.google.com/maps/search/Future+Academy+Govandi+Mumbai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brand-600 font-body text-xs font-semibold mt-1.5 hover:text-brand-700 transition-colors"
                    >
                      <Navigation className="w-3 h-3" />
                      Open in Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0 group-hover:bg-brand-600 transition-colors duration-500">
                    <Phone className="w-4 h-4 text-brand-600 group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-dark/40 uppercase tracking-wider font-medium">Phone</p>
                    <p className="font-body text-sm text-dark/70">
                      <a href="tel:8976718233" className="hover:text-brand-600 transition-colors font-medium">8976718233</a>
                    </p>
                    <p className="font-body text-sm text-dark/70">
                      <a href="tel:9222238280" className="hover:text-brand-600 transition-colors font-medium">9222238280</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0 group-hover:bg-brand-600 transition-colors duration-500">
                    <Clock className="w-4 h-4 text-brand-600 group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-dark/40 uppercase tracking-wider font-medium">Opening Hours</p>
                    <p className="font-body text-sm text-dark/70">Mon – Sat: 7:00 AM – 8:00 PM</p>
                    <p className="font-body text-sm text-dark/70">Sunday: 8:00 AM – 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-item grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href="tel:8976718233" className="group flex items-center gap-3 bg-white rounded-xl p-5 border border-gray-100 hover:border-brand-200/50 hover:shadow-md transition-all duration-500 hover:-translate-y-0.5">
                <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-body text-xs text-dark/40">Call Now</p>
                  <p className="font-body text-sm font-semibold text-dark group-hover:text-brand-600 transition-colors">8976718233</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-dark/20 ml-auto" />
              </a>

              <a href="https://wa.me/918976718233" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 bg-white rounded-xl p-5 border border-gray-100 hover:border-green-200/50 hover:shadow-md transition-all duration-500 hover:-translate-y-0.5">
                <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-body text-xs text-dark/40">WhatsApp</p>
                  <p className="font-body text-sm font-semibold text-dark group-hover:text-green-600 transition-colors">Chat Now</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-dark/20 ml-auto" />
              </a>

              <a href="#home" className="group flex items-center gap-3 bg-white rounded-xl p-5 border border-gray-100 hover:border-brand-200/50 hover:shadow-md transition-all duration-500 hover:-translate-y-0.5">
                <div className="w-10 h-10 rounded-xl bg-accent-500 flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-body text-xs text-dark/40">Counselling</p>
                  <p className="font-body text-sm font-semibold text-dark group-hover:text-accent-600 transition-colors">Book Free Session</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-dark/20 ml-auto" />
              </a>

              <a href="https://www.google.com/maps/search/Future+Academy+Govandi+Mumbai/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 bg-white rounded-xl p-5 border border-gray-100 hover:border-brand-200/50 hover:shadow-md transition-all duration-500 hover:-translate-y-0.5">
                <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center shrink-0">
                  <Navigation className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-body text-xs text-dark/40">Visit</p>
                  <p className="font-body text-sm font-semibold text-dark group-hover:text-brand-600 transition-colors">Get Directions</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-dark/20 ml-auto" />
              </a>
            </div>
          </div>

          <div className="contact-item bg-white rounded-2xl overflow-hidden border border-gray-100 min-h-[350px] md:min-h-[450px] shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.8!2d72.92!3d19.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAwLjAiTiA3MsKwNTUnMTIuMCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ minHeight: '350px' }}
              className="w-full h-full"
              title="Future Academy Govandi Location"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
