"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A section whose body slides open and closed under its heading. The body
 * stays in the page while closed, so its content is still indexed.
 */
export function Disclosure({
  title,
  count,
  className = "",
  children,
}: {
  title: string;
  count: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <section className={className}>
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full cursor-pointer items-baseline justify-between gap-4 text-left font-display text-2xl tracking-tight sm:text-[1.75rem]"
        >
          {title}
          <span className="inline-flex items-center gap-1.5 font-sans text-sm text-muted-foreground">
            {open ? "Hide" : `Show ${count}`}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="inline-flex"
            >
              <ChevronDown aria-hidden="true" className="h-4 w-4" />
            </motion.span>
          </span>
        </button>
      </h2>
      <motion.div
        id={id}
        initial={false}
        animate={open ? "open" : "closed"}
        variants={{
          open: { height: "auto", opacity: 1 },
          closed: { height: 0, opacity: 0 },
        }}
        transition={{
          height: { duration: 0.5, ease: EASE },
          opacity: { duration: 0.3, delay: open ? 0.1 : 0 },
        }}
        inert={!open}
        className="overflow-hidden"
      >
        <motion.div
          animate={{ y: open ? 0 : -16 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="pt-10"
        >
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}
