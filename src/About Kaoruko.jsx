import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const profileFacts = [
  { label: 'Alias', value: 'Waguri-san (as called by Rintaro)' },
  { label: 'Personality', value: 'Warm, bright, playful, soft-spoken' },
  { label: 'Likes', value: 'Desserts, specifically "cakes"' }
]

const carouselImages = [
  '/images/About Kaoruko.png',
  '/images/gallery3.png',
  '/images/gallery6.png',
  '/images/gallery9.png',
]

export default function App() {
  const aboutkaoruko = useRef(null)

  useGSAP(() => {
    gsap.fromTo(
      aboutkaoruko.current,
      { backgroundColor: '#F9A8D4' },
      {
        backgroundColor: 'rgba(255, 255, 255, 0.55)',
        duration: 4,
        ease: 'power2.out',
        overwrite: true
      }
    )

    const media = gsap.matchMedia()
    media.add('(max-width: 639px)', () => {
      const cardsByRow = new Map()
      gsap.utils.toArray('.mobile-fact-reveal', aboutkaoruko.current).forEach((card) => {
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

    return () => media.revert()
  }, { scope: aboutkaoruko })

  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-800">
      <div className="fixed inset-0 bg-[url('/images/download.gif')] bg-cover bg-center bg-no-repeat" />

      <div>
        <div className="relative z-10 mx-auto max-w-5xl px-3 py-6 sm:px-4 sm:py-10 md:py-16">
        <div ref={aboutkaoruko} className="rounded-2xl border-4 border-white/70 bg-white/55 p-3 shadow-[0_25px_70px_rgba(236,72,153,0.18)] backdrop-blur-sm sm:border-8 sm:p-5 md:p-8">
          <div className="mb-6 flex flex-row items-center justify-between gap-2">
            <Link
              to="/"
              className="inline-flex w-fit items-center whitespace-nowrap rounded-full border-2 border-white bg-pink-300 px-3 py-1.5 text-xs font-bold font-pop-rum-kiwi text-white shadow-lg shadow-pink-400/40 transition-shadow hover:shadow-pink-500/60 md:px-4 md:py-2 md:text-sm"
            >
              ← Back
            </Link>

            <nav className="flex flex-wrap items-center justify-end gap-2 text-[10px] font-bold text-white sm:gap-3 sm:text-xs md:text-sm">
              <Link to="/relationships" className="font-pop-rum-kiwi whitespace-nowrap rounded-full border-2 border-white bg-pink-300 px-3 py-1.5 text-xs shadow-lg shadow-pink-400/40 md:px-4 md:py-2">Relationships</Link>
            </nav>
          </div>

          <div className="grid items-center gap-8 md:grid-cols-[240px_1fr]">
            <img
              src="/images/About Kaoruko.png"
              alt="Kaoruko Waguri"
              className="h-64 w-full rounded-2xl border-8 border-white object-cover shadow-xl shadow-pink-300/50 md:h-full"
            />

            <div>
              <p className="mb-2 text-xs font-bold font-pop-rum-kiwi uppercase tracking-[0.35em] text-pink-400">Character profile</p>
              <h1 className="mb-3 font-pop-rum-kiwi text-2xl text-white [text-shadow:-1px_-1px_0_#f6339a,1px_-1px_0_#f6339a,-1px_1px_0_#f6339a,1px_1px_0_#f6339a] sm:text-3xl md:text-4xl">
                和栗薫子 (Kaoruko Waguri)
              </h1>

              <p className="mb-5 text-sm leading-7 text-justify text-slate-700 sm:text-base md:text-lg">
                Kaoruko Waguri, the gentle, cheerful, and always ready to make the room feel lighter.
                Ready your cakes because she will be munching on them one by one, she loves desserts more than anything else.
              </p>

              <p className="mb-5 text-sm leading-7 text-justify text-pink-400 sm:text-base md:text-lg font-tsukuhou-shogo-min">
                "凛太郎くんよりもケーキの方が大好きです！"
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {profileFacts.map((fact) => (
                  <div key={fact.label} className="mobile-fact-reveal rounded-2xl border-2 border-white bg-pink-100/80 p-3 text-center shadow-md shadow-pink-300/50">
                    <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-pink-400 font-pop-rum-kiwi">{fact.label}</div>
                    <div className="text-sm font-bold text-slate-700 font-pop-rum-kiwi">{fact.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}
