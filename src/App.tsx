import { motion, useScroll, useSpring } from "framer-motion";
import Sidebar from "./components/Sidebar";
import Intro from "./sections/Intro";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import { profile } from "./data";

function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

export default function App() {
  return (
    <>
      <Progress />
      <a href="#intro" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-[var(--fg)] focus:px-4 focus:py-2 focus:text-[var(--bg)]">
        Skip to content
      </a>
      <div id="top" className="mx-auto max-w-page px-6 sm:px-10">
        <div className="lg:grid lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-24">
          <div className="pb-10 pt-10 lg:pb-0 lg:pt-0">
            <Sidebar />
          </div>
          <main className="min-w-0">
            <Intro />
            <Experience />
            <Projects />
            <Skills />
            <Achievements />
            <Contact />
            <footer className="rule-t muted flex flex-col gap-2 py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {new Date().getFullYear()} {profile.name}. Set in Source Serif and Inter. Built with React and Vite, hosted on GitHub Pages.
              </p>
              <a href="#top" className="ul">
                Back to top
              </a>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
