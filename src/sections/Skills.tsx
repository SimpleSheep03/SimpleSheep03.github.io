import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { skills } from "../data";

export default function Skills() {
  return (
    <Section id="skills" index="03" title="Toolkit" intro="Everything here has been used in production or in a shipped project, not only in coursework.">
      <dl>
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={Math.min(i * 0.04, 0.16)}>
            <div className="rule-soft-b grid gap-1 py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
              <dt className="label pt-1">{g.group}</dt>
              <dd className="flex flex-wrap gap-x-2 gap-y-2">
                {g.items.map((s) => (
                  <span key={s} className="pill">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
