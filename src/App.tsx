import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, List, Moon, Rows3, Sun } from "lucide-react";
import { chapters } from "./chapters";
import { profile } from "./data";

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

function indexFromHash() {
  const h = window.location.hash.replace("#", "");
  const i = chapters.findIndex((c) => c.id === h);
  return i >= 0 ? i : 0;
}

export default function App() {
  const [i, setI] = useState(indexFromHash);
  const [dir, setDir] = useState(1);
  const [list, setList] = useState(false);
  const { dark, toggle } = useTheme();
  const reduce = useReducedMotion();
  const lock = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const pane = useRef<HTMLElement | null>(null);
  /** True when the current chapter can move in that direction without flipping. */
  const canScroll = (delta: number) => {
    const el = pane.current;
    if (!el || el.scrollHeight <= el.clientHeight + 1) return false;
    if (delta > 0) return el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    return el.scrollTop > 0;
  };
  const n = chapters.length;

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(n - 1, next));
      setI((cur) => {
        if (clamped === cur) return cur;
        setDir(clamped > cur ? 1 : -1);
        return clamped;
      });
    },
    [n],
  );

  useEffect(() => {
    history.replaceState(null, "", "#" + chapters[i].id);
  }, [i]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        if (!list) go(i + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        if (!list) go(i - 1);
      } else if (e.key === "Escape") setList((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go, list]);

  useEffect(() => {
    if (list) return;
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (Math.abs(e.deltaY) < 24 || now - lock.current < 900 || canScroll(e.deltaY)) return;
      lock.current = now;
      go(i + (e.deltaY > 0 ? 1 : -1));
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [i, go, list]);

  const onTouchStart = (e: React.TouchEvent) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY });
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current || list) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) go(i + (dx < 0 ? 1 : -1));
    else if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) && !canScroll(-dy)) go(i + (dy < 0 ? 1 : -1));
  };

  const c = chapters[i];
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -40 }),
  };

  return (
    <div className="relative flex h-full flex-col" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <header className="flex items-center justify-between px-5 pt-5 sm:px-10 sm:pt-7" style={{ paddingTop: "max(1.25rem, env(safe-area-inset-top, 0px))" }}>
        <a href="#hello" onClick={() => go(0)} className="serif text-lg font-medium">
          {profile.name}
        </a>
        <div className="flex items-center gap-2">
          <button onClick={() => setList((v) => !v)} className="pill" aria-pressed={list} title="Toggle list view (Esc)">
            {list ? <Rows3 size={14} /> : <List size={14} />}
            <span className="hidden sm:inline">{list ? "Chapters" : "List view"}</span>
          </button>
          <button onClick={toggle} className="pill" aria-label="Toggle colour theme">
            {dark ? <Sun size={14} /> : <Moon size={14} />}
            <span className="hidden sm:inline">{dark ? "Light" : "Dark"}</span>
          </button>
        </div>
      </header>

      {list ? (
        <main className="min-h-0 flex-1 overflow-y-auto px-5 pb-16 sm:px-10">
          <div className="mx-auto max-w-3xl">
            {chapters.map((ch, k) => (
              <section key={ch.id} id={ch.id} className="border-b py-12 last:border-0" style={{ borderColor: "var(--rule)" }}>
                <p className="label">
                  {k + 1} · {ch.label}
                </p>
                <h2 className="serif mt-3 text-3xl font-medium leading-tight sm:text-4xl" style={{ textWrap: "balance" }}>
                  {ch.headline}
                </h2>
                <p className="muted mt-4 max-w-2xl text-lg leading-relaxed">{ch.lead}</p>
                <div className="mt-8">{ch.body}</div>
              </section>
            ))}
          </div>
        </main>
      ) : (
        <main className="relative min-h-0 flex-1">
          <nav aria-label="Chapters" className="absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-4 sm:left-10 md:flex">
            {chapters.map((ch, k) => (
              <button
                key={ch.id}
                onClick={() => go(k)}
                aria-label={`Chapter ${k + 1}: ${ch.label}`}
                aria-current={k === i}
                className="group flex items-center gap-3"
              >
                <span className={`block rounded-full transition-all duration-500 ${k === i ? "h-7 w-2" : "h-2 w-2 opacity-30 group-hover:opacity-70"}`} style={{ background: "var(--fg)" }} />
                <span className={`text-xs transition-opacity ${k === i ? "opacity-100" : "opacity-0 group-hover:opacity-70"}`}>{ch.label}</span>
              </button>
            ))}
          </nav>

          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.section
              key={c.id}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 overflow-y-auto"
              ref={(el) => {
                pane.current = el;
              }}
            >
              <div className="mx-auto flex min-h-full max-w-5xl flex-col justify-center px-5 py-10 sm:px-10 md:pl-40 lg:pl-48">
                <p className="label">
                  Chapter {i + 1} of {n} · {c.label}
                </p>
                <h1 className="serif mt-4 max-w-[16ch] text-4xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl" style={{ textWrap: "balance" }}>
                  {c.headline}
                </h1>
                <p className="muted mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl">{c.lead}</p>
                <div className="mt-10 sm:mt-12">{c.body}</div>
              </div>
            </motion.section>
          </AnimatePresence>
        </main>
      )}

      {!list ? (
        <footer className="flex items-center justify-between px-5 pb-5 sm:px-10 sm:pb-8" style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom, 0px))" }}>
          <p className="muted hidden text-sm sm:block">→ or swipe to continue · Esc for the list view</p>
          <div className="flex items-center gap-4 sm:ml-auto">
            <span className="muted text-sm tabular-nums">
              {i + 1} / {n}
            </span>
            <button onClick={() => go(i - 1)} disabled={i === 0} className="circle" aria-label="Previous chapter">
              <ArrowLeft size={18} />
            </button>
            <button onClick={() => go(i + 1)} disabled={i === n - 1} className="circle" aria-label="Next chapter">
              <ArrowRight size={18} />
            </button>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
