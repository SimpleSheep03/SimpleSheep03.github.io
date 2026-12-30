import { useState } from "react";
import Section from "../components/Section";
import Reveal from "../components/Reveal";
import { profile } from "../data";
import { Mail, Copy, Check, Github, Linkedin, FileText } from "lucide-react";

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
    <Section id="contact" eyebrow="06. Contact" title="Let's talk" intro="If you are hiring for a backend or SDE role, or just want to talk about distributed systems or competitive programming, my inbox is open.">
      <Reveal>
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-accent-500/15 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="muted text-sm">Email</p>
              <p className="mt-1 break-all font-mono text-lg font-semibold sm:text-2xl">{profile.email}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail size={16} /> Say hello
              </a>
              <button onClick={copy} className="btn-ghost" aria-live="polite">
                {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy email"}
              </button>
            </div>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github size={16} /> GitHub
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
              <FileText size={16} /> Download resume
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
