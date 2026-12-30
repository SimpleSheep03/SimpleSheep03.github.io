import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { about, education } from "../data";
import { GraduationCap } from "lucide-react";

export default function About() {
  return (
    <Section id="about" eyebrow="01. About" title="A backend engineer who likes the failure paths">
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="muted text-base leading-relaxed sm:text-lg">{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-2" delay={0.1}>
          <div className="card p-6">
            <p className="eyebrow mb-4 flex items-center gap-2">
              <GraduationCap size={14} /> Education
            </p>
            <ul className="space-y-5">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="font-semibold leading-snug">{e.school}</p>
                  <p className="text-sm">{e.degree}</p>
                  <p className="muted mt-1 text-sm">{e.period}</p>
                  <p className="muted text-sm">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
