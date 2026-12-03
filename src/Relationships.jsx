import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const relationships = [
  {
    name: '紬凛太郎 (Rintaro Tsumugi)',
    image: '/images/Rintarou.png',
    text: "He is a tall, intimidating-looking student at Chidori High School—an all-boys school known for its delinquent reputation—who frequently gets misjudged because of his bleached blond hair, ear piercings, and stern expression. Despite his rough exterior, Rintaro is genuinely gentle, soft-spoken, and deeply caring, often helping out at his family's cake shop, Patisserie Plain, where he meets and gradually falls for Kaoruko Waguri."
  },
  {
    name: '保科昴 (Subaru Hoshina)',
    image: '/images/Hoshina.png',
    text: "Standing at 172 cm, Subaru is the tallest female character in the series, easily recognizable by her waist-length silver hair, sharp aquamarine-green eyes, and preference for wearing pants outside of her school uniform. She is of mixed Japanese and Swedish heritage, and her striking appearance made her a target of severe bullying by boys during childhood. Kaoruko was the one who stood up for her back then, cementing their lifelong bond."
  },
  {
    name: '夏沢朔 (Natsusawa Saku)',
    image: '/images/Saku.png',
    text: 'Saku has a lean build, dark, slightly tousled hair, and a perpetually cool, detached expression. Unlike most of his peers at Chidori High—a school infamous for low grades and delinquency—Saku is naturally brilliant and effortlessly scores near the top of his class, often acting as the unwilling tutor for Rintaro, Shohei Usami, and Ayato Yorita during exam seasons.'
  }
]

export default function App() {
  const relationship = useRef(null)

  useGSAP(() => {
    gsap.fromTo(
      relationship.current,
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
      gsap.utils.toArray('.mobile-relationship-reveal', relationship.current).forEach((card) => {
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
  }, { scope: relationship })

  return (
    <div className="relative min-h-screen overflow-x-hidden text-slate-800">
      <div className="fixed inset-0 bg-[url('/images/download.gif')] bg-cover bg-center bg-no-repeat" />

      <div className="relative z-10 mx-auto max-w-5xl px-3 py-6 sm:px-4 sm:py-10 md:py-16">
        <div ref={relationship} className="rounded-2xl border-4 border-white/70 bg-white/55 p-3 shadow-[0_25px_70px_rgba(236,72,153,0.18)] backdrop-blur-sm sm:border-8 sm:p-5 md:p-8">
          <div className="mb-6 flex flex-row items-center justify-between gap-2">
            <Link
              to="/"
              className="font-pop-rum-kiwi inline-flex w-fit items-center whitespace-nowrap rounded-full border-2 border-white bg-pink-300 px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-pink-400/40 transition-shadow hover:shadow-pink-500/60 md:px-4 md:py-2"
            >
              ← Back
            </Link>

            <nav className="flex flex-wrap items-center justify-end gap-2 text-[10px] font-bold text-white sm:gap-3 sm:text-xs md:text-sm">
              <Link to="/about-kaoruko" className="font-pop-rum-kiwi whitespace-nowrap rounded-full border-2 border-white bg-pink-300 px-3 py-1.5 text-xs shadow-lg shadow-pink-400/40 transition-shadow hover:shadow-pink-500/60 md:px-4 md:py-2">About</Link>
            </nav>
          </div>

          <h1 className="mb-3 font-pop-rum-kiwi text-3xl text-white [text-shadow:-1px_-1px_0_#f6339a,1px_-1px_0_#f6339a,-1px_1px_0_#f6339a,1px_1px_0_#f6339a] sm:text-4xl md:text-5xl">
            Relationships
          </h1>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {relationships.map((person, index) => (
              <article key={person.name} className={`${index > 0 ? 'mobile-relationship-reveal' : ''} overflow-hidden rounded-[1.75rem] border-4 border-white bg-white/80 shadow-xl shadow-pink-200/50`}>
                <img src={person.image} alt={person.name} className="h-48 w-full object-cover sm:h-56 lg:h-64" />
                <div className="p-4">
                  <h2 className="mb-2 text-base font-bold text-pink-400 font-pop-rum-kiwi sm:text-lg">{person.name}</h2>
                  <p className="text-sm leading-6 text-slate-700 text-justify">{person.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
