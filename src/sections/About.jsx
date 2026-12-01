import { ArrowRight, CapIcon, PinIcon, HeartIcon } from '../Components/Icons'

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-soft px-6 py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.1fr_0.9fr]">
        <div className="reveal-left">
          <p className="mb-3 flex items-center gap-3 text-xs tracking-[0.2em] text-plum uppercase">
            About Me <span className="h-px w-16 bg-plum/40" />
          </p>
          <h2 className="font-display text-4xl font-semibold text-plum sm:text-5xl">A Bit About Me</h2>
          <p className="mt-5 max-w-md text-[1.02rem] text-ink/90" style={{ lineHeight: 1.85 }}>
            I’m a Computer Engineering student who loves building creative solutions and exploring the tech world.
            I’m passionate about UI/UX, web development, and making technology more accessible.
          </p>
          <button
            onClick={() => window.scrollTo({ top: document.getElementById('skills').offsetTop - 64, behavior: 'smooth' })}
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-plum px-6 py-2.5 text-sm text-plum transition hover:bg-plum hover:text-on-plum"
          >
            Learn More <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Info card */}
        <div className="reveal rounded-3xl border border-line bg-card p-7 backdrop-blur-sm">
          <ul className="flex flex-col gap-6 text-sm text-ink">
            <li className="flex items-start gap-5">
              <CapIcon className="mt-0.5 h-6 w-6 shrink-0 text-plum" />
              <div>B.E. in Computer Engineering<br /><span className="text-muted">Himalaya College of Engineering</span></div>
            </li>
            <li className="flex items-center gap-5">
              <PinIcon className="h-6 w-6 shrink-0 text-plum" />
              <div className="font-medium">Kathmandu, Nepal</div>
            </li>
            <li className="flex items-start gap-5">
              <HeartIcon className="mt-0.5 h-6 w-6 shrink-0 text-plum" />
              <div><span className="font-medium">Interests</span><br /><span className="text-muted">Art & drawing · <br></br>Stories about different walks of life ·<br></br> Quiet moments · <br></br>Exploring new things</span></div>
            </li>
          </ul>
        </div>

        {/* Tilted photo with tape */}
        <div className="reveal-right relative mx-auto w-full max-w-[300px]">
          <span className="absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 -rotate-2 bg-[#ecd5c9]/90 shadow-sm" />
          <img
            src="/1.jpg"
            alt="Grishma Dahal"
            className="h-[320px] w-full rotate-3 rounded-2xl border-[6px] border-solid border-white/80 object-cover object-top shadow-[0_16px_40px_rgba(74,35,80,0.2)]"
          />
        </div>
      </div>
    </section>
  )
}