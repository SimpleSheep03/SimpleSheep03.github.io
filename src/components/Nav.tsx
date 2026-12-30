import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, Github, Linkedin, FileText } from "lucide-react";
import { nav, profile } from "../data";

function useTheme() {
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

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { dark, toggle } = useTheme();
  const active = useActiveSection(nav.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md border-b" : ""
      }`}
      style={{ background: scrolled ? "color-mix(in srgb, var(--bg) 80%, transparent)" : "transparent", borderColor: "var(--border)" }}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-accent-500">~/</span>
          {profile.firstName.toLowerCase()}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                  active === n.id ? "text-accent-600 dark:text-accent-300" : "muted hover:text-accent-600 dark:hover:text-accent-300"
                }`}
              >
                <span className="mr-1 font-mono text-[11px] text-accent-500">0{i + 1}.</span>
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a aria-label="GitHub" href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2">
            <Github size={16} />
          </a>
          <a aria-label="LinkedIn" href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2">
            <Linkedin size={16} />
          </a>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2">
            <FileText size={16} /> Resume
          </a>
          <button aria-label="Toggle theme" onClick={toggle} className="btn-ghost !px-3 !py-2">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button aria-label="Toggle theme" onClick={toggle} className="btn-ghost !px-3 !py-2">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button aria-label="Open menu" onClick={() => setOpen((v) => !v)} className="btn-ghost !px-3 !py-2">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t backdrop-blur-md md:hidden" style={{ background: "color-mix(in srgb, var(--bg) 92%, transparent)", borderColor: "var(--border)" }}>
          <ul className="container-x flex flex-col py-3">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm hover:text-accent-600 dark:hover:text-accent-300">
                  {n.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex gap-2 px-3 pb-2">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2">
                <Github size={16} /> GitHub
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2">
                <Linkedin size={16} /> LinkedIn
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2">
                <FileText size={16} /> Resume
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
