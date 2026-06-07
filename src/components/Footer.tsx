import { MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-12 md:py-16 px-6 md:px-10 bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-heading font-bold text-sm shadow-sm">
                FA
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-white">Future</span>
                <span className="font-heading font-bold text-lg text-brand-400"> Academy</span>
              </div>
            </div>
            <p className="font-body text-sm text-white/40 leading-relaxed max-w-xs">
              Premier SSC, HSC, JEE & NEET coaching in Govandi, Mumbai. Building confident, successful students since 2018.
            </p>
          </div>

          <div>
            <p className="font-body text-xs tracking-[0.15em] uppercase text-white/30 font-semibold mb-4">Quick Links</p>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Courses', href: '#courses' },
                { label: 'Results', href: '#results' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a key={link.label} href={link.href} className="font-body text-sm text-white/50 hover:text-white transition-colors duration-300">{link.label}</a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-body text-xs tracking-[0.15em] uppercase text-white/30 font-semibold mb-4">Programs</p>
            <div className="flex flex-col gap-2.5">
              {['SSC (8th–10th)', 'HSC Science', 'HSC Commerce', 'JEE Foundation', 'NEET Foundation'].map((p) => (
                <span key={p} className="font-body text-sm text-white/50">{p}</span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-body text-xs tracking-[0.15em] uppercase text-white/30 font-semibold mb-4">Contact</p>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
                <p className="font-body text-sm text-white/50 leading-relaxed">
                  1st Floor, Iqbal Azmi Hotel,<br />
                  Main Road, Lotus Colony,<br />
                  Govandi, Mumbai – 400043
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-white/30 shrink-0" />
                <div>
                  <p className="font-body text-sm text-white/50"><a href="tel:8976718233" className="hover:text-white transition-colors">8976718233</a></p>
                  <p className="font-body text-sm text-white/50"><a href="tel:9222238280" className="hover:text-white transition-colors">9222238280</a></p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white/30 shrink-0" />
                <a href="mailto:futureacademygovandi@gmail.com" className="font-body text-sm text-white/50 hover:text-white transition-colors">futureacademygovandi@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/20">&copy; {new Date().getFullYear()} Future Academy. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://wa.me/918976718233" target="_blank" rel="noopener noreferrer" className="font-body text-xs text-white/30 hover:text-white transition-colors">WhatsApp</a>
            <span className="text-white/10">|</span>
            <p className="font-body text-xs text-white/20">Built with care by <a href="https://buildhelix.org" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white/50 transition-colors">HELIX</a></p>
          </div>
        </div>
      </div>
    </footer>
  )
}
