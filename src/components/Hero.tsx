import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { GraduationCap, Star } from 'lucide-react'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(overlayRef.current, { opacity: 0, duration: 1.2, ease: 'power2.out', delay: 0.2 })

      const children = textRef.current?.children
      if (children) {
        gsap.fromTo([...children], { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power4.out', delay: 0.6 })
      }

      const ctas = ctaRef.current?.children
      if (ctas) {
        gsap.fromTo([...ctas], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 1.5 })
      }

      if (window.innerWidth > 768) {
        gsap.to('.hero-line', { scaleX: 1, duration: 1, ease: 'power3.out', delay: 0.4 })
        gsap.to('.floating-shape-1', { y: -25, x: 15, duration: 5, ease: 'power1.inOut', yoyo: true, repeat: -1 })
        gsap.to('.floating-shape-2', { y: 20, x: -10, duration: 7, ease: 'power1.inOut', yoyo: true, repeat: -1, delay: 1 })
      }

      if (sectionRef.current) {
        gsap.to(sectionRef.current.querySelector('.parallax-bg'), {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={sectionRef} className="relative min-h-[85vh] md:min-h-screen flex items-center bg-white overflow-hidden">
      <div ref={overlayRef} className="absolute inset-0 bg-white z-10 pointer-events-none" />

      <div className="parallax-bg absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[80%] bg-gradient-to-bl from-brand-50/80 via-brand-50/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-gradient-to-tr from-accent-50/50 to-transparent rounded-full blur-3xl" />
        <div className="floating-shape-1 absolute top-[30%] right-[10%] w-20 h-20 md:w-28 md:h-28 border-2 border-brand-200/40 rounded-full" />
        <div className="floating-shape-2 absolute bottom-[25%] left-[12%] w-12 h-12 md:w-16 md:h-16 border-2 border-accent-200/30 rounded-full" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-48 md:h-96 bg-gradient-to-b from-brand-50/30 to-transparent pointer-events-none" />

      <div className="relative z-20 max-w-7xl mx-auto px-5 md:px-10 w-full pt-24 md:pt-40 pb-12 md:pb-28">
        <div className="max-w-4xl">
          <div className="hero-line origin-left h-0.5 bg-brand-600/30 w-12 md:w-20 mb-5 md:mb-8 scale-x-0 hidden md:block" />

          <div ref={textRef}>
            <div className="overflow-hidden mb-2 md:mb-3">
              <div className="flex items-center gap-2 md:gap-3 text-brand-600 font-body text-[10px] md:text-sm tracking-[0.15em] uppercase font-semibold">
                <GraduationCap className="w-3 h-3 md:w-4 md:h-4" />
                Govandi, Mumbai — Since 2018
              </div>
            </div>

            <div className="overflow-hidden mb-3 md:mb-4">
              <h1 className="font-heading text-[2.5rem] leading-[0.92] sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-dark font-extrabold tracking-tight">
                YOUR FUTURE
                <br />
                <span className="text-brand-600">STARTS HERE.</span>
              </h1>
            </div>

            <div className="overflow-hidden mb-3">
              <p className="font-heading text-sm md:text-lg lg:text-2xl text-brand-600/60 font-semibold tracking-wide leading-relaxed">
                SSC &middot; HSC Science &middot; HSC Commerce &middot; JEE Foundation &middot; NEET Foundation
              </p>
            </div>

            <div className="overflow-hidden">
              <p className="font-body text-sm md:text-base lg:text-lg text-dark/50 max-w-xl leading-relaxed">
                Expert coaching in Govandi helping students build confidence, discipline, and academic excellence through a proven learning system trusted by hundreds of families.
              </p>
            </div>
          </div>

          <div ref={ctaRef} className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3 mt-6 md:mt-10">
            <a href="#admissions" className="group inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3.5 md:py-4 rounded-xl bg-brand-600 text-white font-body text-sm md:text-base font-semibold hover:bg-brand-700 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-[0.97]">
              Book Free Counseling
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
            <a href="https://wa.me/918976718233" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 md:px-8 py-3.5 md:py-4 rounded-xl border-2 border-brand-600/15 text-brand-600 font-body text-sm md:text-base font-semibold hover:bg-brand-50 transition-all duration-300 active:scale-[0.97]">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              WhatsApp Us
            </a>
          </div>

          <div className="flex items-center gap-3 mt-6 md:mt-10 text-dark/30 font-body text-xs">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (<Star key={i} className="w-3 h-3 md:w-3.5 md:h-3.5 fill-amber-400 text-amber-400" />))}
            </div>
            <span className="text-dark/30">Trusted by 500+ students & parents</span>
          </div>
        </div>
      </div>
    </section>
  )
}
