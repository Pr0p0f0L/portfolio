import Image from "next/image";
import type { ReactNode } from "react";
import {
  profile,
  summary,
  highlights,
  education,
  skills,
  experience,
  projects,
} from "@/data/profile";

const nav = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-white/5 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="mb-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
          <span className="h-px w-8 bg-sky-400/60" />
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200">
      {children}
    </span>
  );
}

export default function Home() {
  const links = [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "Call", href: `tel:${profile.phone}` },
    { label: "LinkedIn", href: profile.linkedin },
    ...(profile.github ? [{ label: "GitHub", href: profile.github }] : []),
  ];

  return (
    <>
      {/* Top navigation */}
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0b0f17]/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="font-semibold tracking-tight text-white">
            Avishek<span className="text-sky-400">.</span>
          </a>
          <nav className="hidden gap-6 text-sm text-slate-400 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-sky-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-sky-400 md:hidden"
          >
            Contact
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_auto]">
            <div className="order-2 md:order-1">
              <p className="mb-3 text-sm text-slate-400">
                Hi, I&apos;m
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-4 text-lg font-medium text-sky-300 sm:text-xl">
                {profile.title}
              </p>
              <p className="mt-2 text-slate-400">{profile.roleLine}</p>
              <p className="mt-1 text-sm text-slate-500">{profile.location}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="rounded-full bg-sky-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-sky-400"
                >
                  Get in touch
                </a>
                <a
                  href="#projects"
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30"
                >
                  View projects
                </a>
                {profile.cvFile && (
                  <a
                    href={profile.cvFile}
                    download
                    className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30"
                  >
                    Download CV
                  </a>
                )}
              </div>
            </div>

            <div className="order-1 mx-auto md:order-2">
              <div className="relative h-48 w-48 overflow-hidden rounded-full ring-4 ring-sky-500/30 sm:h-64 sm:w-64">
                <Image
                  src="/avishek.jpg"
                  alt="Portrait of Avishek Chakraborty"
                  fill
                  priority
                  sizes="(min-width: 640px) 256px, 192px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="About">
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300">
            {summary}
          </p>
          <div className="mt-10 grid max-w-xs gap-4">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="text-2xl font-bold text-white">{h.value}</div>
                <div className="mt-1 text-sm text-slate-400">{h.label}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Education */}
        <Section id="education" title="Education">
          <div className="space-y-4">
            {education.map((e) => (
              <div
                key={e.degree}
                className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div>
                  <h3 className="font-semibold text-white">{e.degree}</h3>
                  <p className="text-slate-400">{e.school}</p>
                  <p className="mt-1 text-sm text-slate-300">{e.detail}</p>
                  {e.honor && (
                    <p className="mt-3 inline-block rounded-lg bg-sky-500/10 px-3 py-1.5 text-sm font-bold text-sky-300">
                      {e.honor}
                    </p>
                  )}
                </div>
                <span className="shrink-0 text-sm text-slate-500">
                  {e.period}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills">
          <div className="space-y-8">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="mb-3 font-semibold text-white">{s.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <Tag key={i}>{i}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience">
          <ol className="relative space-y-10 border-l border-white/10 pl-6">
            {experience.map((x) => (
              <li key={x.org + x.period} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-sky-400 ring-4 ring-[#0b0f17]" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-semibold text-white">{x.role}</h3>
                  <span className="text-sm text-slate-500">{x.period}</span>
                </div>
                <p className="text-slate-400">{x.org}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-300 marker:text-slate-600">
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects">
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((p) => (
              <div
                key={p.name}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-sky-400/40"
              >
                <h3 className="font-semibold text-white">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                  {p.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-sky-500/10 px-2 py-0.5 text-xs text-sky-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/10 to-transparent p-8 sm:p-10">
            <h3 className="text-2xl font-bold text-white">
              Let&apos;s work together
            </h3>
            <p className="mt-2 max-w-xl text-slate-300">
              I&apos;m open to roles in data, databases and applied AI. Reach me
              by email or phone.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="break-all text-lg font-medium text-sky-300 hover:text-sky-200"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="text-lg font-medium text-sky-300 hover:text-sky-200"
              >
                {profile.phone}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-5 py-2 text-sm text-slate-200 hover:border-white/30"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/5 py-8 text-center text-sm text-slate-500">
        © {profile.name}
      </footer>
    </>
  );
}
