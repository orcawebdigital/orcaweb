"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Phones only: long copy starts folded to `fold` (a max-md:max-h-* class) with a "Read more" button.
 * From md up, and for copy where only a line or three would be hidden, it is a plain wrapper. The text is always in the HTML.
 */
export function ReadMore({ children, fold = "max-md:max-h-48", more = "Read more", className = "" }: { children: React.ReactNode; fold?: string; more?: string; className?: string }) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [fits, setFits] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || open) return;
    const copy = el.firstElementChild as HTMLElement | null;
    if (!copy) return;
    // the copy's own height, not scrollHeight: reveal animations shift the text and would inflate that
    const ro = new ResizeObserver(() => setFits(copy.offsetHeight <= el.clientHeight + 90));
    ro.observe(copy);
    return () => ro.disconnect();
  }, [open]);

  const toggle = () => {
    if (open) box.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    setOpen(!open);
    // everything below has moved: scroll-driven sections re-measure
    window.setTimeout(() => ScrollTrigger.refresh(), 60);
  };

  return (
    <div className={className}>
      <div
        ref={box}
        id={id}
        className={open || fits ? "" : `${fold} max-md:overflow-hidden max-md:[mask-image:linear-gradient(180deg,#000_calc(100%-4.5rem),transparent)]`}
      >
        {children}
      </div>
      {(open || !fits) && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={toggle}
          className="mt-3 inline-flex h-11 items-center gap-2 text-sm font-semibold text-biolume md:hidden"
        >
          {open ? "Read less" : more}
          <svg aria-hidden viewBox="0 0 24 24" className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      )}
    </div>
  );
}

/** Every screen size: extra copy that stays closed behind a button until the reader asks for it. */
export function Expand({ children, more = "Read more", className = "" }: { children: React.ReactNode; more?: string; className?: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <div
        id={id}
        inert={!open}
        onTransitionEnd={(e) => e.target === e.currentTarget && e.propertyName === "grid-template-rows" && ScrollTrigger.refresh()}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-expo)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-biolume">
        {open ? "Read less" : more}
        <svg aria-hidden viewBox="0 0 24 24" className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
