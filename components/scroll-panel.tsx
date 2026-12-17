"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

/**
 * A scrollable region that, while more content lies below, shows a blurred
 * band at its bottom edge inviting the reader to scroll.
 */
export function ScrollPanel({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setMore(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
      <div ref={ref} className={className}>
        {children}
      </div>
      <motion.button
        type="button"
        initial={false}
        animate={{ opacity: more ? 1 : 0, y: more ? 0 : 6 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        tabIndex={-1}
        aria-hidden="true"
        onClick={() =>
          ref.current?.scrollBy({
            top: ref.current.clientHeight * 0.8,
            behavior: "smooth",
          })
        }
        className={`absolute inset-x-0 bottom-0 hidden h-16 items-end justify-center rounded-b-xl bg-linear-to-t from-background/90 to-transparent pb-2 text-xs font-medium text-muted-foreground backdrop-blur-[3px] [mask-image:linear-gradient(to_top,black_55%,transparent)] lg:flex ${
          more ? "" : "pointer-events-none"
        }`}
      >
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-3 py-1 shadow-sm">
          Scroll for more
          <ChevronDown className="h-3.5 w-3.5" />
        </span>
      </motion.button>
    </div>
  );
}
