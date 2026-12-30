import { useState } from "react";
import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { profile } from "../data";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard may be blocked; the mailto link still works */
    }
  };
  return (
    <Section id="contact" index="05" title="Get in touch" intro="If you are hiring for a backend or SDE role, or want to talk about distributed systems or competitive programming, my inbox is open.">
      <Reveal>
        <a href={`mailto:${profile.email}`} className="ul serif inline-block break-all text-2xl font-medium sm:text-4xl">
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <button onClick={copy} className="ul muted" aria-live="polite">
            {copied ? "Copied" : "Copy email"}
          </button>
          <a className="ul" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="ul" href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="ul" href={profile.resume} target="_blank" rel="noreferrer">
            Resume (PDF)
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
