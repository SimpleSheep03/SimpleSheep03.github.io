import Reveal from "../components/Reveal";
import { about, profile, stats } from "../data";

export default function Intro() {
  return (
    <section id="intro" className="scroll-mt-20 pb-14 pt-4 sm:pb-20 lg:pt-16">
      <Reveal>
        <p className="serif text-[1.65rem] leading-[1.3] sm:text-[2.1rem] lg:text-[2.4rem]">
          I build backend systems that stay correct when partners time out, queues replay and traffic spikes.{" "}
          <span className="muted">
            Right now that means courier integrations, compensating workflows and the small services around them at Meesho.
          </span>
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="mt-12 grid grid-cols-2 gap-y-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="pr-6">
              <dd className="serif text-3xl font-medium tabular-nums sm:text-4xl">{s.value}</dd>
              <dt className="muted mt-1 text-[13px] leading-snug">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_14rem]">
          <div className="max-w-2xl space-y-4 text-[15.5px] leading-relaxed">
            {about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="text-sm">
            <p className="label">Currently</p>
            <p className="mt-2">{profile.status}.</p>
            <p className="muted mt-1">Bengaluru, or remote.</p>
            <a href={`mailto:${profile.email}`} className="ul accent mt-3 inline-block">
              {profile.email}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
