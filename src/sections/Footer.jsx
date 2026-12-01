import { ArrowUp } from '../Components/Icons'

const LINKS = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Footer() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-soft px-6 py-5 text-xs text-ink/80 lg:px-16">
      <p>© Grishma Dahal. All rights reserved.</p>
      <div className="flex items-center gap-6">
        {LINKS.map((l) => (
          <button key={l} onClick={() => go(l.toLowerCase())} className="transition hover:text-plum">{l}</button>
        ))}
        <button
          onClick={() => go('home')}
          aria-label="Back to top"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-plum text-on-plum transition hover:-translate-y-0.5"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  )
}