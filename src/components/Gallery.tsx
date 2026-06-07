import { useState, useEffect, useRef, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const images = [
  { src: '/images/future-academy/teaching.webp', alt: 'Classroom teaching session at Future Academy Govandi', size: 'large' },
  { src: '/images/future-academy/classroom-1.webp', alt: 'Students studying at desks in Govandi coaching center', size: 'small' },
  { src: '/images/future-academy/students-1.webp', alt: 'Students collaborating at Future Academy Mumbai', size: 'small' },
  { src: '/images/future-academy/graduation.webp', alt: 'Student achievement celebration at Future Academy', size: 'large' },
  { src: '/images/future-academy/exam.webp', alt: 'Student writing exam paper in Govandi classroom', size: 'small' },
  { src: '/images/future-academy/group-study.webp', alt: 'Students studying together at coaching class in Mumbai', size: 'small' },
  { src: '/images/future-academy/library.webp', alt: 'Students reading at Future Academy study area', size: 'small' },
  { src: '/images/future-academy/building.webp', alt: 'Future Academy educational environment Govandi', size: 'small' },
]

function ImageSkeleton() {
  return (
    <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 animate-shimmer bg-[length:200%_100%] rounded-2xl" />
  )
}

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [lightboxIdx, setLightboxIdx] = useState(0)
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())

  const handleImageLoad = useCallback((idx: number) => {
    setLoadedImages(prev => new Set(prev).add(idx))
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll('.gallery-item')
      if (items) {
        gsap.fromTo([...items], { y: 50, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.08, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (lightbox) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  const openLightbox = (idx: number) => {
    setLightboxIdx(idx)
    setLightbox(images[idx].src)
  }

  const closeLightbox = () => setLightbox(null)

  const navigateLightbox = (dir: number) => {
    const newIdx = lightboxIdx + dir
    if (newIdx >= 0 && newIdx < images.length) {
      setLightboxIdx(newIdx)
      setLightbox(images[newIdx].src)
    }
  }

  useEffect(() => {
    if (!lightbox) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigateLightbox(-1)
      else if (e.key === 'ArrowRight') navigateLightbox(1)
      else if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightbox, lightboxIdx])

  return (
    <section id="gallery" ref={sectionRef} className="py-20 md:py-28 px-6 md:px-10 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-brand-600 font-semibold mb-3">Gallery</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark">
            Life at <span className="text-brand-600">Future Academy</span>
          </h2>
          <p className="font-body text-base text-dark/50 max-w-xl mx-auto mt-4 leading-relaxed">
            A glimpse into our classrooms, students, and learning environment.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[240px] gap-2 md:gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => openLightbox(i)}
              className={`gallery-item relative overflow-hidden rounded-2xl group cursor-pointer text-left ${
                img.size === 'large' ? 'col-span-2 row-span-2' : ''
              }`}
            >
              {!loadedImages.has(i) && <ImageSkeleton />}
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                  loadedImages.has(i) ? 'opacity-100' : 'opacity-0'
                } group-hover:scale-110`}
                loading="lazy"
                onLoad={() => handleImageLoad(i)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-3 left-3 right-3 text-white/90 font-body text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                {img.alt}
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute top-4 right-4 md:top-6 md:right-6 text-white/70 hover:text-white transition-colors z-10" aria-label="Close lightbox">
            <X className="w-8 h-8" />
          </button>

          {lightboxIdx > 0 && (
            <button onClick={(e) => { e.stopPropagation(); navigateLightbox(-1) }} className="absolute left-4 md:left-6 text-white/50 hover:text-white transition-colors z-10">
              <ChevronLeft className="w-10 h-10" />
            </button>
          )}
          {lightboxIdx < images.length - 1 && (
            <button onClick={(e) => { e.stopPropagation(); navigateLightbox(1) }} className="absolute right-4 md:right-6 text-white/50 hover:text-white transition-colors z-10">
              <ChevronRight className="w-10 h-10" />
            </button>
          )}

          <img
            src={lightbox}
            alt={images[lightboxIdx].alt}
            className="max-w-full max-h-[90vh] object-contain rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 font-body text-xs">
            {lightboxIdx + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  )
}
