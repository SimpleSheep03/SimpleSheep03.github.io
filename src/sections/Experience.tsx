import Section from "../components/Section";
import Reveal from "../components/Reveal";
import Disclosure from "../components/Disclosure";
import { education, experience } from "../data";

export default function Experience() {
  return (
    <Section id="experience" index="01" title="Experience">
      <ol>
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.role}`} className="rule-soft-b">
            <Reveal delay={Math.min(i * 0.05, 0.2)}>
              <article className="grid gap-2 py-7 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
                <div className="muted font-mono text-[13px] leading-6">
                  <p>{job.period}</p>
                  <p className="text-[12px] opacity-80">{job.location}</p>
                </div>
                <div>
                  <h3 className="text-[17px] font-medium leading-snug">
                    {job.role} <span className="muted font-normal">· {job.company}</span>
                  </h3>
                  <p className="muted mt-2 max-w-2xl text-[15px] leading-relaxed">{job.summary}</p>
                  {job.bullets.length > 1 ? (
                    <Disclosure className="mt-4" variant="button" label="Show details" closeLabel="Hide details">
                      <ul className="space-y-2.5 text-[15px] leading-relaxed">
                        {job.bullets.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span className="muted mt-[11px] h-px w-3 shrink-0 bg-current" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="muted mt-4 font-mono text-[12.5px]">{job.tags.join(" · ")}</p>
                    </Disclosure>
                  ) : null}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal delay={0.1}>
        <div className="mt-10 grid gap-2 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
          <p className="label pt-1">Education</p>
          <ul className="space-y-3">
            {education.map((e) => (
              <li key={e.school} className="grid gap-1 text-[15px] sm:grid-cols-[1fr_auto] sm:gap-6">
                <p>
                  {e.degree}, <span className="muted">{e.school}</span> · {e.detail.split(" · ")[0]}
                </p>
                <p className="muted font-mono text-[13px] sm:text-right">{e.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
