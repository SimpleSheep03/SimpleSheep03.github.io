import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import { profile } from "./data";

export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent-500 focus:px-4 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <footer className="border-t py-8" style={{ borderColor: "var(--border)" }}>
        <div className="container-x muted flex flex-col items-center justify-between gap-2 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind. Hosted on GitHub Pages.
          </p>
          <a href="#top" className="hover:text-accent-500">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
