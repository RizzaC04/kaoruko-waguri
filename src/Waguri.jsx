import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { useRef, useState } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const pictureFade = 'linear-gradient(to bottom, transparent 82%, white 100%)'

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const pageRef = useRef(null)

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add('(max-width: 639px)', () => {
      const cardsByRow = new Map()
      gsap.utils.toArray('.mobile-gallery-reveal', pageRef.current).forEach((card) => {
        const rowTop = Math.round(card.getBoundingClientRect().top)
        const row = cardsByRow.get(rowTop) || []
        row.push(card)
        cardsByRow.set(rowTop, row)
      })

      cardsByRow.forEach((row) => {
        gsap.from(row, {
          y: 60,
          opacity: 0,
          scale: 0.95,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row[0],
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        })
      })
    })

    media.add('(min-width: 640px)', () => {
      gsap.from('.reveal-image', {
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reveal-image',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.reveal-image2', {
        y: 60,
        opacity: 0,
        scale: 0.95,
        duration: 2.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reveal-image',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => media.revert()
  }, { scope: pageRef })

  return (
    <div ref={pageRef}>
      <div>
      <div className="relative min-h-screen overflow-x-hidden text-slate-800">
        <div className="fixed inset-0 bg-[url('/images/download.gif')] bg-cover bg-center bg-no-repeat opacity-100"/>
        <div
        className="relative z-10 mx-auto max-w-6xl px-3 py-6 sm:px-4 sm:py-10 md:py-16">
          <div className="relative w-full">
            <img src="/images/bg1.png"
                 alt="Taberareusa"
                 className="block h-auto w-full rounded-2xl border-4 border-white sm:border-8 md:border-10"/>
            <div className="absolute inset-x-1 bottom-1 flex h-14 flex-nowrap items-center justify-between gap-1 rounded-b-xl bg-white/55 px-2 sm:inset-x-2 sm:bottom-2 sm:h-20 sm:rounded-b-lg sm:gap-4 sm:px-5 md:inset-x-2.5 md:bottom-2.5 md:rounded-b-md">
              <div
                className="absolute left-3 top-1/2 -mt-3 h-16 w-16 -translate-y-1/2 rounded-full bg-pink-400/40 p-0.5 sm:left-5 sm:-mt-4 sm:h-20 sm:w-20 md:left-7 md:-mt-10 md:h-35 md:w-35">
                <img src="/images/pfp3.png"
                     alt="Kaoruko Waguri"
                     className="h-full w-full rounded-full border-2 border-white object-cover sm:border-6"/>
              </div>
              <h1 className="ml-18 min-w-0 shrink-0 translate-y-0 font-pop-rum-kiwi text-[13px] leading-none text-white [text-shadow:-1px_-1px_0_#f6339a,1px_-1px_0_#f6339a,-1px_1px_0_#f6339a,1px_1px_0_#f6339a] flex flex-col sm:ml-24 sm:-translate-y-0.5 sm:text-xl md:ml-44 md:text-3xl">
                <span translate='yes'>和栗薫子</span>
                <span className="whitespace-nowrap text-[8px] sm:text-xs">(Kaoruko Waguri)</span>
              </h1>
              <nav className="ml-auto flex shrink-0 translate-y-1.5 items-center justify-end gap-0.5 text-white text-[8px] font-pop-rum-kiwi font-bold max-[320px]:flex-col max-[320px]:items-end sm:translate-y-0 sm:gap-3 sm:text-xs md:gap-8 md:mx-5">
                <Link to="/about-kaoruko" 
                  className="whitespace-nowrap rounded-lg border border-white bg-pink-300 px-1 py-0.5 max-[380px]:px-1.5 text-[8px] leading-none text-white shadow-lg shadow-pink-400/50 transition-shadow hover:shadow-pink-500/90 sm:rounded-2xl sm:border-2 sm:px-2 sm:py-1.5 sm:text-[10px] md:text-xs">About Kaoruko</Link>
                <Link to="/relationships" 
                  className="whitespace-nowrap rounded-lg border border-white bg-pink-300 px-1 py-0.5 max-[380px]:px-1.5 text-[8px] leading-none text-white shadow-lg shadow-pink-400/50 transition-shadow hover:shadow-pink-500/90 sm:rounded-2xl sm:border-2 sm:px-2 sm:py-1.5 sm:text-[10px] md:text-xs">Relationships</Link>
              </nav>
            </div>
          </div>
          <div
          className="gallery-background reveal-image relative h-fit min-h-144 w-full bg-white my-8 rounded-2xl border-4 border-white flex flex-col items-center sm:my-15 sm:min-h-215 sm:border-8 md:border-10">
          <img
              src="/images/keki (1).png"
              alt="Keki"
              className="h-28 w-3/4 object-contain sm:h-40 sm:w-1/2"/>
            <div className="relative h-fit w-full">
            <div className="relative z-0 mx-auto my-10 grid w-full max-w-4xl grid-cols-1 items-start gap-3 px-2 sm:my-20 sm:grid-cols-2 sm:gap-4 sm:px-4">
              <div className="reveal-image flex flex-col gap-4 max-sm:contents">
                <button
                  type="button"
                  onClick={() => setSelectedImage('/images/gallery1.png')}
                  aria-label="View image"
                  className="mobile-gallery-reveal max-sm:order-1 w-full border-8 border-white rounded-3xl p-0 text-left shadow-lg shadow-pink-400/50 transition-all hover:shadow-pink-500/90 focus-visible:outline-4 focus-visible:outline-pink-400 duration-300 ease-out hover:scale-102 cursor-pointer">
                  <img
                    src="/images/gallery1.png"
                    alt="Confession"
                    className="block h-auto w-full object-contain object-top rounded-2xl"/>
                </button>
                <div 
                  className="mobile-gallery-reveal reveal-image2 max-sm:order-3 w-full border-8 border-white rounded-3xl">
                  <img
                    src="/images/gallery5.png"
                    alt=""
                    className="block h-auto w-full object-contain rounded-2xl"/>
                </div>
              </div>
              <div className="reveal-image flex flex-col gap-4 max-sm:contents">
                <button 
                  type="button"
                  onClick={() => setSelectedImage('/images/gallery8.png')}
                  aria-label="View image"
                  className="mobile-gallery-reveal max-sm:order-2 w-full border-8 border-white rounded-3xl p-0 text-left shadow-lg shadow-pink-400/50 transition-all hover:shadow-pink-500/90 focus-visible:outline-4 focus-visible:outline-pink-400 duration-300 ease-out hover:scale-102 cursor-pointer">
                  <img
                    src="/images/gallery8.png"
                    alt="HK Kaoruko"
                    className="reveal-image block h-auto w-full object-contain object-top rounded-2xl"/>
                </button>
                <div className="mobile-gallery-reveal reveal-image2 max-sm:order-4 w-full border-8 border-white rounded-3xl">
                  <img
                    src="/images/gallery3.png"
                    alt="Kikyo"
                    className="block h-auto w-full object-contain object-center rounded-2xl"/>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
                style={{ backgroundImage: pictureFade }}
              />
            </div>
            </div>
            <Link to="/album"
              className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 -translate-y-12 rounded-2xl border-2 border-white bg-pink-300 px-4 py-1.5 text-sm text-white font-pop-rum-kiwi shadow-lg shadow-pink-400/50 transition-shadow hover:shadow-pink-500/90 sm:bottom-4 sm:-translate-y-20 sm:px-5 sm:py-2 sm:text-base">See More</Link>
         </div>
        </div>
     </div>
    </div>
    {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setSelectedImage(null)}
          className="image-viewer-overlay fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6">
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 top-4 z-10 rounded-full border border-white/30 bg-black/60 px-3 py-1 text-2xl leading-none text-white shadow-lg transition-colors hover:bg-black/80 sm:right-6 sm:top-6">
            &times;
          </button>
          <img
            src={selectedImage}
            alt={selectedImage === '/images/gallery8.png' ? 'HK Kaoruko' : 'Confession'}
            onClick={(event) => event.stopPropagation()}
            className="image-viewer-image block max-h-[90vh] max-w-[92vw] object-contain"/>
        </div>
      )}
    </div>
  )
}