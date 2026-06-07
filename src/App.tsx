import { useEffect } from 'react'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import Trust from './components/Trust'
import Stats from './components/Stats'
import WhyParentsTrust from './components/WhyParentsTrust'
import Faculty from './components/Faculty'
import Courses from './components/Courses'
import TrustSignals from './components/TrustSignals'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import Admission from './components/Admission'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StickyMobileBar from './components/StickyMobileBar'

export default function App() {
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? scrollTop / docHeight : 0
      document.documentElement.style.setProperty('--scroll-progress', String(progress))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Stats />
        <Faculty />
        <WhyParentsTrust />
        <Courses />
        <TrustSignals />
        <Testimonials />
        <Gallery />
        <FAQ />
        <Admission />
        <Contact />
        <Footer />
      </main>
      <StickyMobileBar />
    </>
  )
}
