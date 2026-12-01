import { ArrowRight, DocIcon, GitHubIcon, LinkedInIcon, EmailIcon } from '../Components/Icons'
import { EMAIL, GITHUB, LINKEDIN, CV_URL } from '../constants'
import { composeEmail } from '../utils/email'

const scrollTo = (id) =>
  window.scrollTo({ top: document.getElementById(id).getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' })

const circle =
  'flex h-11 w-11 items-center justify-center rounded-full bg-card text-plum border border-line transition hover:-translate-y-0.5 hover:bg-plum hover:text-on-plum'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-bg px-6 pt-28 pb-20 lg:px-16 lg:pt-32 lg:pb-28">
      {/* soft blob */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-blob/50 blur-3xl" />

      {/* wavy line */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden w-full text-plum/30 lg:block"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        height="220"
      >
        <path d="M0 210 C 320 190, 520 70, 900 120 S 1250 30, 1440 40" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Text */}
        <div className="animate-fade-up text-center lg:text-left">
          <p className="font-display text-4xl text-plum italic sm:text-5xl">Hello, I’m</p>
          <h1 className="mt-1 font-display text-5xl leading-tight font-bold text-plum sm:text-7xl">
            Grishma Dahal <span className="align-middle text-4xl font-normal">♡</span>
          </h1>
          <p className="mt-5 text-xs tracking-[0.4em] text-ink/80 uppercase sm:text-sm">Computer Engineering Student</p>
          <p className="mx-auto mt-6 max-w-md font-display text-xl text-ink lg:mx-0">
            Turning ideas into elegant and impactful digital experiences.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-medium text-on-plum transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              View My Projects <ArrowRight className="h-4 w-4" />
            </button>

            {/* Opens the CV in a new tab (no download) */}
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-plum px-6 py-3 text-sm font-medium text-plum transition hover:bg-plum hover:text-on-plum"
            >
              <DocIcon className="h-4 w-4" /> View CV
            </a>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-plum px-6 py-3 text-sm font-medium text-plum transition hover:bg-plum hover:text-on-plum"
            >
              Contact Me
            </button>
          </div>

          <div className="mt-8 flex justify-center gap-4 lg:justify-start">
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className={circle}><GitHubIcon /></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={circle}><LinkedInIcon /></a>
            <a
              href={`mailto:${EMAIL}`}
              onClick={(e) => {
                e.preventDefault()
                composeEmail({ subject: 'Hello Grishma' })
              }}
              aria-label="Email"
              className={circle}
            >
              <EmailIcon />
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="animate-fade-left relative mx-auto" style={{ animationDelay: '0.3s' }}>
          <span className="absolute -top-2 right-2 text-2xl text-plum">✦</span>
          <span className="absolute right-0 -bottom-6 text-2xl text-plum">✦</span>
          <div className="relative h-[380px] w-[290px] overflow-hidden rounded-t-[160px] rounded-b-[60px] bg-gradient-to-b from-blob to-blob/60 shadow-[0_20px_60px_rgba(92,45,102,0.18)] sm:h-[480px] sm:w-[360px] lg:h-[520px] lg:w-[400px]">
            <img src="/11.png" alt="Grishma Dahal" className="h-full w-full object-cover object-top" />
          </div>
        </div>
      </div>
    </section>
  )
}