import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { experience } from "../data";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="02. Experience" title="Where I have worked" intro="Close to a year of production backend work at Meesho, plus earlier internships and teaching.">
      <ol className="relative ml-2 border-l sm:ml-4" style={{ borderColor: "var(--border)" }}>
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.role}`} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span className="absolute -left-[9px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent-500" style={{ background: "var(--bg)" }}>
              {i === 0 ? <span className="h-1.5 w-1.5 rounded-full bg-accent-500" /> : null}
            </span>
            <Reveal delay={0.05}>
              <div className="card card-hover p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="text-lg font-semibold sm:text-xl">
                      {job.role} <span className="text-accent-500">@ {job.company}</span>
                    </h3>
                    {job.team ? <p className="muted text-sm">{job.team}</p> : null}
                  </div>
                  <div className="muted font-mono text-xs sm:text-right sm:text-sm">
                    <p className="inline-flex items-center gap-1.5">
                      <Briefcase size={13} /> {job.period}
                    </p>
                    <p>{job.location}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {job.bullets.map((b) => (
                    <li key={b} className="muted flex gap-3 text-sm leading-relaxed sm:text-[15px]">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span key={t} className="chip font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
