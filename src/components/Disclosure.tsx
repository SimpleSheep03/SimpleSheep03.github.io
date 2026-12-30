import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

type Props = {
  label?: string;
  closeLabel?: string;
  children: ReactNode;
  className?: string;
  /** "text" is a quiet inline link; "button" is a bordered pill that stands out. */
  variant?: "text" | "button";
};

/** A toggle that keeps secondary text out of the first read. */
export default function Disclosure({ label = "Details", closeLabel = "Less", children, className, variant = "text" }: Props) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const id = useId();
  const chevron = <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />;
  return (
    <div className={className}>
      {variant === "button" ? (
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={id} className="pill-strong">
          {open ? closeLabel : label}
          {chevron}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={id}
          className="ul muted inline-flex items-center gap-1.5 text-[13px] font-medium"
        >
          <span aria-hidden className="inline-block w-3 text-center">
            {open ? "−" : "+"}
          </span>
          {open ? closeLabel : label}
        </button>
      )}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            key="body"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
