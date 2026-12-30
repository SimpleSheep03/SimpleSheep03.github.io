import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { nav, profile } from "../data";

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage may be unavailable */
    }
  };
  return { dark, toggle };
}

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? "");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

function useLocalTime() {
  const fmt = () => new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 15000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

export default function Sidebar() {
  const active = useActiveSection(nav.map((n) => n.id));
  const { dark, toggle } = useTheme();
  const time = useLocalTime();

  return (
    <aside className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-16">
      <div>
        <a href="#top" className="serif block text-4xl font-medium leading-none sm:text-5xl">
          {profile.name}
        </a>
        <p className="mt-4 text-lg">{profile.role}</p>
        <p className="muted mt-1 text-[15px]">
          {profile.location} · <span className="font-mono text-sm tabular-nums">{time}</span> local
        </p>
        <p className="muted mt-6 max-w-xs text-[15px] leading-relaxed">
          Close to a year on Meesho's logistics platform in Java and Go. {profile.status}.
        </p>

        <nav aria-label="Sections" className="mt-12 hidden lg:block">
          <ul className="space-y-3">
            {nav.map((n) => {
              const on = active === n.id;
              return (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="group flex items-center gap-3 text-sm">
                    <span className={`h-px bg-current transition-all duration-500 ease-out ${on ? "w-10" : "w-4 opacity-40 group-hover:w-8 group-hover:opacity-100"}`} />
                    <span className={on ? "" : "muted group-hover:text-current"}>{n.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm lg:mt-0">
        <a className="ul" href={profile.links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="ul" href={profile.links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="ul" href={profile.resume} target="_blank" rel="noreferrer">
          Resume
        </a>
        <a className="ul" href={`mailto:${profile.email}`}>
          Email
        </a>
        <button onClick={toggle} className="pill gap-2 !text-[13px]" aria-label="Toggle colour theme">
          {dark ? <Sun size={14} /> : <Moon size={14} />}
          {dark ? "Light" : "Dark"}
        </button>
      </div>
    </aside>
  );
}
