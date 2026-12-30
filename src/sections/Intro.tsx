import Reveal from "../components/Reveal";
import Disclosure from "../components/Disclosure";
import { about, stats } from "../data";

export default function Intro() {
  return (
    <section id="intro" className="scroll-mt-20 border-t pb-14 pt-10 sm:pb-20 lg:border-0 lg:pt-16" style={{ borderColor: "var(--rule)" }}>
      <Reveal>
        <p className="serif text-[1.65rem] leading-[1.3] sm:text-[2.1rem] lg:text-[2.4rem]">
          I build backend systems that stay correct when partners time out, queues replay and traffic spikes.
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
        <Disclosure label="A little more about me" closeLabel="Less about me" className="mt-10" variant="button">
          <div className="max-w-2xl space-y-4 text-[15.5px] leading-relaxed">
            {about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Disclosure>
      </Reveal>
    </section>
  );
}
