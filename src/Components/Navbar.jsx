import { useState, useEffect } from 'react'
import { DocIcon } from './Icons'
import { CV_URL } from '../constants'

const NAV_LINKS = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' })
    setMenuOpen(false)
  }

  useEffect(() => {
    const onScroll = () => {
      let cur = 'home'
      NAV_LINKS.forEach((n) => {
        const el = document.getElementById(n.toLowerCase())
        if (el && el.getBoundingClientRect().top <= 120) cur = n.toLowerCase()
      })
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed inset-x-0 top-0 z-[100] border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <button onClick={() => go('home')} className="flex items-center gap-1 font-display text-3xl text-plum" aria-label="Home">
          GD <span className="text-sm">✦</span>
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((name) => {
            const id = name.toLowerCase()
            const isActive = active === id
            return (
              <button
                key={name}
                onClick={() => go(id)}
                className={`relative py-1 font-display text-[1.05rem] transition-colors ${isActive ? 'text-plum' : 'text-ink/80 hover:text-plum'}`}
              >
                {name}
                <span className={`absolute inset-x-0 -bottom-1 h-px bg-plum transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          {/* Opens the CV in a new tab (no download) */}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-plum px-5 py-2 text-sm font-medium text-on-plum transition hover:-translate-y-0.5 hover:shadow-lg sm:inline-flex"
          >
            <DocIcon className="h-4 w-4" /> View CV
          </a>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu" className="flex flex-col gap-[5px] p-1 md:hidden">
            <span className={`block h-0.5 w-6 rounded-full bg-plum transition-transform ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block h-0.5 w-6 rounded-full bg-plum transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 rounded-full bg-plum transition-transform ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-line bg-bg px-6 pb-4 md:hidden">
          {NAV_LINKS.map((name) => (
            <button
              key={name}
              onClick={() => go(name.toLowerCase())}
              className="block w-full border-b border-line py-3 text-left font-display text-lg text-ink"
            >
              {name}
            </button>
          ))}
          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="block py-3 font-display text-lg text-plum">
            View CV ↗
          </a>
        </div>
      )}
    </nav>
  )
}