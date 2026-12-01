import { ArrowRight, CodeIcon, LayoutIcon, ServerIcon, WrenchIcon } from '../Components/Icons'

const SKILLS = [
  { title: 'Programming', items: 'Python, C / C++, JavaScript, SQL', Icon: CodeIcon },
  { title: 'Frontend', items: 'HTML5, CSS3, React', Icon: LayoutIcon },
  { title: 'Backend', items: 'Django, REST APIs', Icon: ServerIcon },
  { title: 'Tools', items: 'GitHub, VS Code, Figma, Postman, Vercel', Icon: WrenchIcon },
]

export default function Skills() {
  return (
    <section id="skills" className="relative bg-bg px-6 py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal-left">
          <p className="mb-3 flex items-center gap-3 text-xs tracking-[0.2em] text-plum uppercase">
            My Skills <span className="h-px w-16 bg-plum/40" />
          </p>
          <h2 className="font-display text-4xl font-semibold text-plum sm:text-5xl">Skills &amp; Technologies</h2>
          <p className="mt-4 text-ink/90">A blend of creativity and technical skills.</p>
          <button
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-plum px-6 py-2.5 text-sm text-plum transition hover:bg-plum hover:text-on-plum"
          >
            Explore Projects <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SKILLS.map(({ title, items, Icon }, i) => (
            <div
              key={title}
              className={`reveal delay-${(i % 3) + 1} flex items-start gap-4 rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(92,45,102,0.12)]`}
            >
              <Icon className="mt-1 h-8 w-8 shrink-0 text-plum" />
              <div>
                <h3 className="font-display text-lg font-semibold text-plum">{title}</h3>
                <p className="mt-1 text-sm text-muted" style={{ lineHeight: 1.7 }}>{items}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}