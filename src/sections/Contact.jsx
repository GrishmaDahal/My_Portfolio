import { useState } from 'react'
import { ArrowRight, GitHubIcon, LinkedInIcon, EmailIcon, CopyIcon, CheckIcon, DocIcon } from '../Components/Icons'
import { EMAIL, GITHUB, LINKEDIN, CV_URL } from '../constants'
import { composeEmail } from '../utils/email'

const circle =
  'flex h-11 w-11 items-center justify-center rounded-full bg-card text-plum border border-line transition hover:-translate-y-0.5 hover:bg-plum hover:text-on-plum'

const field =
  'w-full rounded-lg border border-line bg-bg/60 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-plum'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    composeEmail({
      subject: `Portfolio message from ${form.name || 'a visitor'}`,
      body: `${form.message}\n\n— ${form.name}\n${form.email}`,
    })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-bg px-6 py-20 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Left */}
        <div className="reveal-left">
          <p className="mb-3 flex items-center gap-3 text-xs tracking-[0.2em] text-plum uppercase">
            Get In Touch <span className="h-px w-16 bg-plum/40" />
          </p>
          <h2 className="font-display text-4xl font-semibold text-plum sm:text-5xl">Let’s Connect</h2>
          <p className="mt-4 max-w-sm text-ink/90">
            Feel free to reach out for collaborations, opportunities or just a hello.
          </p>

          <div className="mt-6 flex gap-4">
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

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span>{EMAIL}</span>
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-plum transition hover:bg-plum hover:text-on-plum"
            >
              {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
              {copied ? 'Copied!' : 'Copy email'}
            </button>
          </div>

          {/* Opens the CV in a new tab (no download) */}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-plum underline underline-offset-4"
          >
            <DocIcon className="h-4 w-4" /> View my CV
          </a>
        </div>

        {/* Right */}
        <div className="reveal-right grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-card p-6 backdrop-blur-sm sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input required value={form.name} onChange={set('name')} placeholder="Name" className={field} />
              <input required type="email" value={form.email} onChange={set('email')} placeholder="Email Address" className={field} />
            </div>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={set('message')}
              placeholder="Message"
              className={`${field} mt-4 resize-none`}
            />
            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-plum px-7 py-3 text-sm font-medium text-on-plum transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Send Message <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="hidden -rotate-6 font-script text-3xl text-plum lg:block">
            Thanks for visiting! <span className="text-xl">♡</span>
          </p>
        </div>
      </div>
    </section>
  )
}