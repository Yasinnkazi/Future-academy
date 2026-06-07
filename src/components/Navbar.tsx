import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'Results', href: '#results' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.to(navRef.current, {
      paddingTop: scrolled ? '0.5rem' : '0.75rem',
      paddingBottom: scrolled ? '0.5rem' : '0.75rem',
      backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0)',
      boxShadow: scrolled ? '0 1px 3px rgba(0,0,0,0.06)' : '0 0 0 transparent',
      duration: 0.4,
      ease: 'power3.out',
    })
    gsap.to(logoRef.current, { scale: scrolled ? 0.9 : 1, duration: 0.4, ease: 'power3.out' })
  }, [scrolled])

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
      gsap.fromTo(menuRef.current, { x: '100%', opacity: 0 }, { x: '0%', opacity: 1, duration: 0.4, ease: 'power3.out' })
      const links = menuRef.current?.querySelectorAll('.mobile-link')
      if (links) {
        gsap.fromTo([...links], { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, stagger: 0.06, ease: 'power3.out', delay: 0.15 })
      }
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 px-5 md:px-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#home" ref={logoRef} className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white font-heading font-bold text-xs md:text-base shadow-sm">
            FA
          </div>
          <div>
            <span className="font-heading font-bold text-base md:text-xl text-dark">Future</span>
            <span className="font-heading font-bold text-base md:text-xl text-brand-600"> Academy</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="font-body text-sm font-medium text-dark/60 hover:text-brand-600 transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-brand-600 after:transition-all after:duration-300 hover:after:w-full">
              {link.label}
            </a>
          ))}
          <a
            href="#admissions"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 text-white font-body text-xs font-bold hover:from-accent-600 hover:to-accent-700 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Admissions Open
          </a>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-xl hover:bg-gray-100 active:scale-95 transition-all duration-200" aria-label="Toggle menu">
          <div className="relative w-6 h-5">
            <span className={`absolute left-0 top-0 w-full h-0.5 bg-dark rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 top-2' : ''}`} />
            <span className={`absolute left-0 top-2 w-full h-0.5 bg-dark rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 top-4 w-full h-0.5 bg-dark rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 top-2' : ''}`} />
          </div>
        </button>
      </div>

      {isOpen && (
        <div ref={overlayRef} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[-1]" onClick={() => setIsOpen(false)} />
      )}

      <div
        ref={menuRef}
        className="fixed top-0 right-0 bottom-0 w-[280px] bg-white shadow-2xl z-50 md:hidden flex flex-col"
        style={{ transform: 'translateX(100%)' }}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center text-white font-heading font-bold text-xs">FA</div>
            <span className="font-heading font-bold text-sm text-dark">Menu</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors" aria-label="Close">
            <X className="w-5 h-5 text-dark" />
          </button>
        </div>

        <div className="flex-1 p-5 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="mobile-link block px-4 py-3.5 rounded-xl font-body text-sm font-medium text-dark/70 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="p-5 border-t border-gray-100 space-y-3">
          <a href="#admissions" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-accent-500 to-accent-600 text-white font-body text-sm font-bold active:scale-[0.98] transition-transform">
            Admissions Open 2026-27
          </a>
          <a href="https://wa.me/918976718233" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-gray-200 text-dark/70 font-body text-sm font-medium hover:bg-gray-50 transition-all duration-200">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            WhatsApp
          </a>
        </div>
      </div>
    </nav>
  )
}
