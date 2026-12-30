import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = { id: string; eyebrow: string; title: string; intro?: string; children: ReactNode };

export default function Section({ id, eyebrow, title, intro, children }: Props) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-2">{eyebrow}</p>
          <h2 className="section-title">{title}</h2>
          {intro ? <p className="muted mt-3 max-w-2xl text-base leading-relaxed">{intro}</p> : null}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
