import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = { id: string; index: string; title: string; intro?: string; children: ReactNode };

/** A section with a hairline rule, a small mono index on the left and a serif title. */
export default function Section({ id, index, title, intro, children }: Props) {
  return (
    <section id={id} className="rule-t scroll-mt-20 py-14 sm:py-20">
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-[6rem_1fr] sm:gap-8">
          <p className="label pt-2">{index}</p>
          <div>
            <h2 className="serif text-3xl font-medium sm:text-4xl">{title}</h2>
            {intro ? <p className="muted mt-3 max-w-xl text-[15px] leading-relaxed">{intro}</p> : null}
          </div>
        </div>
      </Reveal>
      <div className="mt-10 sm:pl-[8rem]">{children}</div>
    </section>
  );
}
