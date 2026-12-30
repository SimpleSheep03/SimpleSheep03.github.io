import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { achievements } from "../data";
import { ExternalLink, Trophy } from "lucide-react";

export default function Achievements() {
  return (
    <Section id="achievements" eyebrow="05. Achievements" title="Competitive programming" intro="Ratings are maximums reached on each platform. Profiles are public, click through to verify.">
      <div className="grid gap-5 sm:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal key={a.platform} delay={i * 0.07} className="h-full">
            <a href={a.link} target="_blank" rel="noreferrer" className="card card-hover group flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-accent-500/10 p-2 text-accent-600 dark:text-accent-300">
                  <Trophy size={18} />
                </span>
                <ExternalLink size={16} className="muted transition-colors group-hover:text-accent-500" />
              </div>
              <p className="muted mt-5 text-sm font-medium">{a.platform}</p>
              <p className="text-xl font-bold">{a.title}</p>
              <p className="mt-2 font-mono text-4xl font-bold text-accent-500">{a.rating}</p>
              <p className="muted mt-2 text-sm">{a.detail}</p>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6" delay={0.2}>
        <p className="muted text-sm">
          Also: teaching assistant at CodePlus, IIIT Allahabad, for a year (DSA and competitive programming for 50+ students, 2 practice contests organised).
        </p>
      </Reveal>
    </Section>
  );
}
