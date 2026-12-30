import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, FileText, MapPin } from "lucide-react";
import { profile, stats } from "../data";

function useTypewriter(words: string[], typing = 70, pause = 1600) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    let t: number;
    if (!deleting && text === word) t = window.setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((v) => v + 1);
      return;
    } else t = window.setTimeout(() => setText(word.slice(0, text.length + (deleting ? -1 : 1))), deleting ? typing / 2 : typing);
    return () => window.clearTimeout(t);
  }, [text, deleting, i, words, typing, pause]);
  return text;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(profile.roles);
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] -z-10 h-[420px] w-[420px] rounded-full bg-accent-500/20 blur-3xl animate-float" />
      <div className="pointer-events-none absolute bottom-[-120px] left-[-10%] -z-10 h-[360px] w-[360px] rounded-full bg-sky-500/10 blur-3xl" />

      <div className="container-x">
        <motion.p {...fade(0)} className="eyebrow mb-4">
          Hi, my name is
        </motion.p>
        <motion.h1 {...fade(0.08)} className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          {profile.name}.
        </motion.h1>
        <motion.h2 {...fade(0.16)} className="muted mt-3 text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          <span className="text-accent-500">{typed}</span>
          <span className="ml-0.5 inline-block w-[3px] animate-blink bg-accent-500" style={{ height: "0.9em", verticalAlign: "-0.1em" }} />
        </motion.h2>
        <motion.p {...fade(0.24)} className="muted mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
          {profile.tagline}
        </motion.p>

        <motion.div {...fade(0.32)} className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn-primary">
            See my work <ArrowDown size={16} />
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost">
            <FileText size={16} /> Resume
          </a>
          <a href={`mailto:${profile.email}`} className="btn-ghost">
            <Mail size={16} /> Email me
          </a>
          <a aria-label="GitHub" href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost !px-3">
            <Github size={18} />
          </a>
          <a aria-label="LinkedIn" href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost !px-3">
            <Linkedin size={18} />
          </a>
        </motion.div>

        <motion.div {...fade(0.4)} className="muted mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} /> {profile.location}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
            </span>
            {profile.status}
          </span>
        </motion.div>

        <motion.dl {...fade(0.5)} className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {stats.map((s) => (
            <div key={s.label} className="card card-hover p-4 sm:p-5">
              <dt className="muted order-2 mt-1 text-xs leading-snug sm:text-sm">{s.label}</dt>
              <dd className="order-1 font-mono text-2xl font-bold text-accent-500 sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
