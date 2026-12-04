import { useRef, useState, useEffect, useCallback } from 'react'
import { ArrowRight, ArrowLeft } from '../Components/Icons'
import { GITHUB } from '../constants'

const PROJECTS = [
  { title: 'StyleMind', desc: 'Smart Wardrobe Assistant using Computer Vision', github: 'https://github.com/GrishmaDahal/Stylemind-Smart_Wardrobe_Assistant_for_Women_using_Computer_Vision', image: '/stylemind.png' },
  { title: 'Sticky Notes App', desc: 'Full stack sticky notes application', github: 'https://github.com/GrishmaDahal/Sticky_Notes_App', image: '/stickynotes.png' },
  { title: 'Django LMS', desc: 'Learning Management System with Django & MySQL', github: 'https://github.com/GrishmaDahal/Django-Project-LMS', image: '/lms.png' },
  { title: 'Book Data Pipeline', desc: 'Scrape, process and analyze book data', github: 'https://github.com/GrishmaDahal/Book_Data_Pipeline', image: '/bookdata.png' },
  { title: 'Ant Simulation', desc: 'Ant colony behavior simulated in Python', github: 'https://github.com/GrishmaDahal/Ant_Simulation_Project', image: '/ant.png' },
  { title: 'Contact Management', desc: 'Command-line contact manager in C', github: 'https://github.com/GrishmaDahal/Contact_Management_System', image: '/contact.png' },
  { title: 'Quiz Application', desc: 'Interactive quiz app built in C++', github: 'https://github.com/GrishmaDahal/Quiz', image: '/Quiz.png' },
  { title: 'University Website', desc: 'Responsive site in pure HTML & CSS', github: 'https://github.com/GrishmaDahal/University_Website_Project', image: '/university.png' },
  { title: 'Lung Cancer Prediction', desc: 'ML model predicting lung cancer risk', github: 'https://github.com/GrishmaDahal/Lung_Cancer_Prediction', image: '/lung.png' },
]

const GAP = 16 // matches gap-4

const arrowBtn =
  'flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-plum transition hover:bg-plum hover:text-on-plum disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-card disabled:hover:text-plum'

export default function Projects() {
  const track = useRef(null)
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false })
  const [dragging, setDragging] = useState(false)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const slide = (dir) => {
    const el = track.current
    el.scrollBy({ left: dir * (el.firstElementChild.offsetWidth + GAP) * 2, behavior: 'smooth' })
  }

  /* Mouse drag (touch uses native swipe) */
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return
    drag.current = { down: true, startX: e.clientX, startLeft: track.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d.down) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 5) { d.moved = true; setDragging(true) }
    if (d.moved) track.current.scrollLeft = d.startLeft - dx
  }
  const endDrag = () => {
    if (!drag.current.down) return
    drag.current.down = false
    setDragging(false)
  }
  const onClickCapture = (e) => {
    // don't open a project link if the user was dragging
    if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false }
  }

  return (
    <section id="projects" className="relative bg-soft px-6 py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="reveal-left">
          <p className="mb-3 flex items-center gap-3 text-xs tracking-[0.2em] text-plum uppercase">
            My Projects <span className="h-px w-16 bg-plum/40" />
          </p>
          <h2 className="font-display text-4xl font-semibold text-plum sm:text-5xl">Featured Projects</h2>
          <p className="mt-4 max-w-xs text-ink/90">Projects that showcase my skills and passion. Slide to see more.</p>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-plum px-6 py-2.5 text-sm text-plum transition hover:bg-plum hover:text-on-plum"
          >
            View All Projects <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="reveal flex min-w-0 items-center gap-3">
          <div
            ref={track}
            onScroll={update}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={onClickCapture}
            className={`no-scrollbar flex min-w-0 flex-1 gap-4 overflow-x-auto pb-2 select-none ${
              dragging ? 'cursor-grabbing snap-none' : 'cursor-grab snap-x snap-mandatory'
            }`}
          >
            {PROJECTS.map((p) => (
              <a
                key={p.title}
                href={p.github}
                target="_blank"
                rel="noreferrer"
                draggable={false}
                className="group w-[220px] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-solid shadow-[0_6px_24px_rgba(92,45,102,0.08)] transition hover:-translate-y-1"
              >
                <img src={p.image} alt={p.title} draggable={false} className="h-28 w-full bg-blob object-cover" />
                <div className="flex items-center justify-between gap-2 p-4">
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1 text-xs text-muted">{p.desc}</p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blob/60 text-plum transition group-hover:bg-plum group-hover:text-on-plum">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <button onClick={() => slide(-1)} disabled={edges.start} aria-label="Previous projects" className={arrowBtn}><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={() => slide(1)} disabled={edges.end} aria-label="Next projects" className={arrowBtn}><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}