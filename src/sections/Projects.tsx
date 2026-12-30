import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { projects, type Project } from "../data";

function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1">
      →
    </span>
  );
}

function Featured({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal delay={Math.min(index * 0.08, 0.2)}>
      <article className="py-10">
        <a href={p.live ?? p.code} target="_blank" rel="noreferrer" className="group block">
          <div className="frame overflow-hidden rounded-md">
            {p.image ? (
              <img
                src={p.image}
                alt={`${p.name} screenshot`}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="serif flex aspect-[16/9] items-center justify-center text-6xl">{p.name[0]}</div>
            )}
          </div>
        </a>
        <div className="mt-7 grid gap-6 sm:grid-cols-[1fr_1fr] sm:gap-10">
          <div>
            <p className="label">{String(index + 1).padStart(2, "0")} · Side project</p>
            <h3 className="serif mt-2 text-3xl font-medium">{p.name}</h3>
            <p className="muted mt-1 text-[15px]">{p.subtitle}</p>
            {p.metric ? <p className="mt-3 font-mono text-[13px]">{p.metric}</p> : null}
            <p className="mt-4 text-[15px] leading-relaxed">{p.description}</p>
            <div className="mt-5 flex gap-6 text-sm">
              {p.live ? (
                <a href={p.live} target="_blank" rel="noreferrer" className="ul group">
                  Visit site <Arrow />
                </a>
              ) : null}
              {p.code ? (
                <a href={p.code} target="_blank" rel="noreferrer" className="ul group muted">
                  Source <Arrow />
                </a>
              ) : null}
            </div>
          </div>
          <div className="sm:pt-7">
            <ul className="space-y-2.5 text-[14.5px] leading-relaxed">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="muted mt-[11px] h-px w-3 shrink-0 bg-current" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="muted mt-4 font-mono text-[12.5px]">{p.tags.join(" · ")}</p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Row({ p, n }: { p: Project; n: number }) {
  return (
    <li className="rule-soft-b">
      <Reveal delay={Math.min(n * 0.04, 0.16)}>
        <div className="row-hover -mx-4 grid gap-2 rounded-md px-4 py-6 sm:grid-cols-[3rem_1fr_auto] sm:gap-6">
          <p className="muted font-mono text-[13px] pt-0.5">{String(n + 1).padStart(2, "0")}</p>
          <div>
            <h3 className="text-[16.5px] font-medium">{p.name}</h3>
            <p className="muted text-sm">{p.subtitle}</p>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{p.description}</p>
            <p className="muted mt-3 font-mono text-[12.5px]">{p.tags.join(" · ")}</p>
          </div>
          {p.metric ? <p className="font-mono text-[13px] sm:max-w-[11rem] sm:text-right">{p.metric}</p> : <span />}
        </div>
      </Reveal>
    </li>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.kind === "featured");
  const rest = projects.filter((p) => p.kind !== "featured");
  return (
    <Section id="projects" index="02" title="Work" intro="Two side projects with real users, then the production systems I owned at Meesho.">
      <div className="divide-y" style={{ borderColor: "var(--rule-soft)" }}>
        {featured.map((p, i) => (
          <Featured key={p.name} p={p} index={i} />
        ))}
      </div>
      <Reveal>
        <p className="label mt-10">At Meesho and beyond</p>
      </Reveal>
      <ol className="mt-2">
        {rest.map((p, i) => (
          <Row key={p.name} p={p} n={i} />
        ))}
      </ol>
    </Section>
  );
}
