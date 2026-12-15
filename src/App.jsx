import { profile, about, highlights, experience, projects, skills, certifications, education } from './data.js'

const nav = ['About', 'Experience', 'Projects', 'Skills', 'Credentials', 'Contact']

function Section({ id, title, children }) {
  return (
    <section id={id.toLowerCase()} className="scroll-mt-20 py-20">
      <h2 className="mb-10 flex items-center gap-3 text-2xl font-semibold text-white">
        <span className="font-mono text-base text-teal-400">/</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Tag({ children }) {
  return (
    <span className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
      {children}
    </span>
  )
}

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="font-mono font-medium text-white">bhavanagk<span className="text-teal-400">.dev</span></a>
          <nav className="hidden gap-6 text-sm sm:flex">
            {nav.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-teal-300">{n}</a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="flex min-h-[80vh] flex-col justify-center py-20">
          <p className="mb-4 font-mono text-teal-400">Hi, I'm</p>
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-2xl font-medium text-slate-400 sm:text-3xl">{profile.title}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={profile.resume} target="_blank" rel="noreferrer"
               className="rounded-lg bg-teal-400 px-5 py-3 font-semibold text-slate-950 hover:bg-teal-300">
              View resume
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer"
               className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-white hover:border-teal-400">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"
               className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-white hover:border-teal-400">
              LinkedIn
            </a>
          </div>
        </section>

        <Section id="About" title="About">
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed">
            {about.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
                <div className="text-3xl font-bold text-teal-300">{h.value}</div>
                <div className="mt-2 text-sm text-slate-400">{h.label}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="Experience" title="Experience">
          <ol className="relative space-y-10 border-l border-slate-800 pl-8">
            {experience.map((job) => (
              <li key={job.company} className="relative">
                <span className="absolute -left-[38.5px] top-1.5 h-3 w-3 rounded-full border-2 border-teal-400 bg-slate-950" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    {job.role} <span className="text-teal-400">@ {job.company}</span>
                  </h3>
                  <span className="font-mono text-sm text-slate-500">{job.period}</span>
                </div>
                {job.client && <p className="mt-1 text-sm text-slate-400">{job.client}</p>}
                <ul className="mt-3 list-disc space-y-1 pl-5">
                  {job.points.map((pt, i) => <li key={i}>{pt}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="Projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name}
                className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-teal-400/50">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-500">{p.domain}</span>
                  <span className="text-xs text-amber-300">{p.status}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => <Tag key={s}>{s}</Tag>)}
                </div>
                {(p.demo || p.code) && (
                  <div className="mt-5 flex gap-5 text-sm font-medium">
                    {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="text-teal-300 hover:underline">Live demo →</a>}
                    {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="text-teal-300 hover:underline">Source code →</a>}
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="Skills" title="Skills">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group} className="rounded-2xl border border-slate-800 p-5">
                <h3 className="mb-3 font-semibold text-white">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((s) => <Tag key={s}>{s}</Tag>)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="Credentials" title="Certifications & Education">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              {certifications.map((c) => (
                <div key={c.name} className="rounded-2xl border border-slate-800 p-5">
                  <div className="font-semibold text-white">{c.name}</div>
                  <div className="mt-1 text-sm text-slate-400">{c.issuer} · {c.year}</div>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {education.map((e) => (
                <div key={e.degree} className="rounded-2xl border border-slate-800 p-5">
                  <div className="font-semibold text-white">{e.degree}</div>
                  <div className="mt-1 text-sm text-slate-400">{e.school} · {e.years}</div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="Contact" title="Contact">
          <p className="max-w-2xl text-lg">
            Open to senior engineering and tech lead roles. The fastest way to reach me is email.
          </p>
          <a href={`mailto:${profile.email}`}
             className="mt-6 inline-block rounded-lg bg-teal-400 px-5 py-3 font-semibold text-slate-950 hover:bg-teal-300">
            {profile.email}
          </a>
        </Section>
      </main>

      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </footer>
    </>
  )
}
