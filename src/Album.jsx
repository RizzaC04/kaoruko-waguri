import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { useRef, useState } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const gallery = [
  {image: '/images/gallery1.png' },
  {image: '/images/gallery8.png' },
  {image: '/images/gallery5.png' },
  {image: '/images/gallery3.png' },
  {image: '/images/gallery10.png' },
  {image: '/images/gallery4.png' },
  {image: '/images/gallery11.png' },
  {image: '/images/gallery6.png' },
  {image: '/images/gallery7.png' },
  {image: '/images/gallery12.png' },
  {image: '/images/gallery13.png' },
  {image: '/images/gallery14.png' },
  {image: '/images/gallery15.png' },
  {image: '/images/gallery16.png' },
  {image: '/images/gallery17.png' }
]

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null)
  const pageRef = useRef(null)

  useGSAP(() => {
    const cardsByRow = new Map()
    gsap.utils.toArray('.album-card-reveal', pageRef.current).forEach((card) => {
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
  }, { scope: pageRef })

  return (
    <div ref={pageRef}>
      <div className="relative min-h-screen overflow-x-clip text-slate-800">
       <div className="fixed inset-0 bg-[url('/images/download.gif')] bg-cover bg-center bg-no-repeat opacity-100" />
         <div className="relative z-10 mx-auto max-w-6xl px-3 py-6 sm:px-4 sm:py-10 md:py-16">
           <div className="rounded-2xl border-4 border-white/70 bg-[url('/images/bg2.png')] p-3 shadow-[0_25px_70px_rgba(236,72,153,0.18)] backdrop-blur-sm sm:border-8 sm:p-5 md:p-8">
             <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <Link
                  to="/"
                  className="inline-flex w-fit items-center whitespace-nowrap rounded-full border border-white bg-pink-300 px-2 py-1 text-[10px] font-bold font-pop-rum-kiwi text-white shadow-lg shadow-pink-400/40 transition-shadow hover:shadow-pink-500/60 sm:border-2 sm:px-3 sm:py-1.5 sm:text-xs md:px-4 md:py-2 md:text-sm"
                >
                   ← Back
                </Link>
              </div>

              <img 
                src="/images/keki (1).png"
                className="mx-auto -mt-8 my-4 block h-28 w-3/4 object-contain sm:-mt-10 sm:my-5 sm:h-40 sm:w-1/2" >
              </img>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {gallery.map((item) => (
                <div
                  key={item.image}
                  className="relative w-full transition-transform duration-300 ease-out hover:z-10 hover:scale-105"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedImage(item.image)}
                    aria-label="View full image"
                    className="album-card-reveal block w-full cursor-zoom-in overflow-hidden rounded-2xl border-8 border-white p-0 text-left shadow-lg shadow-pink-400/50 transition-shadow duration-300 hover:shadow-pink-500/90 focus-visible:outline-4 focus-visible:outline-pink-400"
                  >
                    <img src={item.image} alt="" className="block h-48 w-full object-cover object-center sm:h-52 lg:h-56" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        {selectedImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            onClick={() => setSelectedImage(null)}
            className="image-viewer-overlay fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          >
            <button
              type="button"
              aria-label="Close image"
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/30 bg-black/60 px-3 py-1 text-2xl leading-none text-white shadow-lg transition-colors hover:bg-black/80 sm:right-6 sm:top-6"
            >
              &times;
            </button>
            <img
              src={selectedImage}
              alt="Full-size gallery image"
              onClick={(event) => event.stopPropagation()}
              className="image-viewer-image block max-h-[90vh] max-w-[92vw] object-contain"
            />
          </div>
        )}
      </div>
    </div>
  )
}
