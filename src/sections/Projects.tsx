import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { projects, type Project } from "../data";
import { ExternalLink, Github, Sparkles, Building2, FlaskConical } from "lucide-react";

function Links({ p }: { p: Project }) {
  if (!p.live && !p.code) return null;
  return (
    <div className="flex items-center gap-3">
      {p.live ? (
        <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 hover:underline dark:text-accent-300">
          Live <ExternalLink size={14} />
        </a>
      ) : null}
      {p.code ? (
        <a href={p.code} target="_blank" rel="noreferrer" className="muted inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent-600 dark:hover:text-accent-300">
          Code <Github size={14} />
        </a>
      ) : null}
    </div>
  );
}

function Featured({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <article className="card card-hover group relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-500/10 blur-2xl transition-opacity group-hover:opacity-100 sm:opacity-60" />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-1 flex items-center gap-1.5">
              <Sparkles size={12} /> Featured project
            </p>
            <h3 className="text-2xl font-bold tracking-tight">{p.name}</h3>
            <p className="muted text-sm">{p.subtitle}</p>
          </div>
          <Links p={p} />
        </div>
        {p.metric ? <p className="mt-4 inline-block rounded-lg bg-accent-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-accent-600 dark:text-accent-300">{p.metric}</p> : null}
        <p className="muted mt-4 leading-relaxed">{p.description}</p>
        <ul className="mt-4 space-y-2">
          {p.bullets.map((b) => (
            <li key={b} className="muted flex gap-3 text-sm leading-relaxed">
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="chip font-mono">
              {t}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

function Compact({ p, index }: { p: Project; index: number }) {
  const Icon = p.kind === "work" ? Building2 : FlaskConical;
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <article className="card card-hover flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-xl bg-accent-500/10 p-2 text-accent-600 dark:text-accent-300">
            <Icon size={18} />
          </span>
          <Links p={p} />
        </div>
        <h3 className="mt-4 text-lg font-semibold leading-snug">{p.name}</h3>
        <p className="muted text-sm">{p.subtitle}</p>
        {p.metric ? <p className="mt-3 font-mono text-xs font-semibold text-accent-600 dark:text-accent-300">{p.metric}</p> : null}
        <p className="muted mt-3 flex-1 text-sm leading-relaxed">{p.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="chip font-mono !px-2.5 !py-0.5 !text-[11px]">
              {t}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.kind === "featured");
  const rest = projects.filter((p) => p.kind !== "featured");
  return (
    <Section id="projects" eyebrow="03. Projects" title="Things I have built" intro="Two side projects with real users, and the production systems I owned at work.">
      <div className="grid gap-6 lg:grid-cols-2">
        {featured.map((p, i) => (
          <Featured key={p.name} p={p} index={i} />
        ))}
      </div>
      <Reveal className="mt-12" delay={0.1}>
        <p className="eyebrow mb-4">Work highlights and experiments</p>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {rest.map((p, i) => (
          <Compact key={p.name} p={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
