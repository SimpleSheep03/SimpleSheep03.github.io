import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { achievements } from "../data";

export default function Achievements() {
  return (
    <Section id="achievements" index="04" title="Competitive programming" intro="Maximum ratings reached on each platform. The profiles are public; click through to verify.">
      <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
        {achievements.map((a, i) => (
          <Reveal key={a.platform} delay={Math.min(i * 0.07, 0.2)}>
            <a href={a.link} target="_blank" rel="noreferrer" className="group block border-l pl-5" style={{ borderColor: "var(--rule)" }}>
              <p className="label">{a.platform}</p>
              <p className="serif mt-2 text-5xl font-medium tabular-nums transition-colors group-hover:text-[var(--accent)]">{a.rating}</p>
              <p className="mt-1 text-[15px] font-medium">{a.title}</p>
              <p className="muted mt-1 text-sm leading-snug">{a.detail}</p>
              <p className="ul mt-3 inline-block text-sm">Profile →</p>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.2}>
        <p className="muted mt-10 max-w-2xl text-[15px] leading-relaxed">
          For a year I was also a teaching assistant at CodePlus, IIIT Allahabad: data structures and competitive programming for 50+ students, and two practice contests organised.
        </p>
      </Reveal>
    </Section>
  );
}
