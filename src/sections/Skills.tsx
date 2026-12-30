import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { skills } from "../data";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="04. Skills" title="What I work with" intro="Everything here has been used in production or in a shipped project, not just in coursework.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.05} className="h-full">
            <div className="card card-hover h-full p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent-600 dark:text-accent-400">{g.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="chip hover:border-accent-500/50 hover:text-accent-600 dark:hover:text-accent-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
