"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/Section";
import { values } from "@/content/site";

/**
 * Value Framework. Left: the intro plus a sticky index of all five values that lights up as
 * each card passes the middle of the screen. Right: every value as a full card (nothing
 * stacked or hidden), so the section reads completely on any screen.
 */
export function ValuesStack({ intro, index = "07" }: { intro: string; index?: string }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const cards = Array.from(list.current?.querySelectorAll<HTMLElement>("[data-value]") ?? []);
    if (!cards.length) return;
    // desktop: a thin band across the middle of the viewport decides which value is "current";
    // phones/tablets: the cards sit in a swipe row, so its scroll position decides
    const row = list.current!;
    const mq = window.matchMedia("(min-width: 1024px)");
    const io = new IntersectionObserver(
      (entries) => {
        if (!mq.matches) return;
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.value));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    cards.forEach((c) => io.observe(c));
    const onSwipe = () => {
      const max = row.scrollWidth - row.clientWidth;
      if (mq.matches || max <= 0) return;
      setActive(Math.round((row.scrollLeft / max) * (cards.length - 1)));
    };
    row.addEventListener("scroll", onSwipe, { passive: true });
    return () => {
      io.disconnect();
      row.removeEventListener("scroll", onSwipe);
    };
  }, []);

  // phones/tablets: slide the row to the previous / next card
  const step = (d: number) => {
    const row = list.current;
    const card = row?.querySelector<HTMLElement>(`[data-value="${active + d}"]`);
    const first = row?.querySelector<HTMLElement>('[data-value="0"]');
    if (row && card && first) row.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: "smooth" });
  };

  const pct = ((active + 1) / values.length) * 100;

  return (
    <section className="relative section-y" aria-labelledby="values-heading">
      <div aria-hidden className="pointer-events-none absolute left-[-10%] top-1/3 -z-10 h-[40vw] w-[40vw] rounded-full bg-marine/20 blur-[120px]" />
      <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:self-start">
          <Eyebrow index={index}>Value Framework</Eyebrow>
          <h2 id="values-heading" data-split="words" className="mt-5 text-h2">
            Our Philosophy & Core Values
          </h2>
          <p data-reveal="up" className="mt-4 max-w-md text-copy text-mist md:mt-5">
            {intro}
          </p>

          {/* index of the five values (desktop): fills the column and tracks the reader */}
          <div className="relative mt-10 hidden pl-6 lg:block">
            <span aria-hidden className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px bg-white/10" />
            <span
              aria-hidden
              className="absolute left-0 top-1 w-px bg-gradient-to-b from-biolume to-tide shadow-[0_0_10px_#67e8f9] transition-[height] duration-700 ease-[var(--ease-expo)]"
              style={{ height: `calc((100% - 0.5rem) * ${pct / 100})` }}
            />
            <ul className="space-y-4">
              {values.map((v, i) => (
                <li key={v.title}>
                  <a
                    href={`#value-${i + 1}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(`value-${i + 1}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className={`flex items-baseline gap-4 transition-colors duration-500 ${active === i ? "text-white" : "text-foam/60 hover:text-foam/85"}`}
                  >
                    <span className={`font-[family-name:var(--font-mono)] text-xs ${active === i ? "text-biolume" : ""}`}>0{i + 1}</span>
                    <span className="text-h4">{v.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="min-w-0">
        {/* phones/tablets: a swipe row of cards; desktop: the full stacked list */}
        <ol
          ref={list}
          className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-1 [scrollbar-width:none] lg:mx-0 lg:block lg:space-y-5 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {values.map((v, i) => (
            <li key={v.title} id={`value-${i + 1}`} data-value={i} className="w-[82%] shrink-0 snap-start scroll-mt-32 sm:w-[60%] lg:w-auto">
              <div
                data-reveal="up"
                className={`group relative h-full overflow-hidden rounded-card border p-6 transition-[border-color,background-color] duration-700 md:p-8 ${
                  active === i ? "border-biolume/30 bg-[linear-gradient(150deg,#0a3450,#04182a_65%)]" : "border-white/[0.07] bg-[linear-gradient(150deg,#072a40,#03121e_65%)]"
                }`}
              >
                <div
                  aria-hidden
                  className={`absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sea/25 blur-3xl transition-opacity duration-700 ${active === i ? "opacity-100" : "opacity-40"}`}
                />
                <div className="relative flex items-start justify-between gap-4 md:gap-6">
                  <h3 className="text-h3 text-white">
                    {v.title}
                  </h3>
                  <span className="mt-1 text-tag text-biolume">0{i + 1}</span>
                </div>
                <p className="relative mt-3 max-w-xl text-copy text-mist">{v.body}</p>
              </div>
            </li>
          ))}
        </ol>
        {/* swipe position (phones/tablets) */}
        <div className="mt-5 flex items-center justify-between gap-4 lg:hidden">
          <div className="flex gap-1.5" aria-hidden>
            {values.map((v, i) => (
              <span key={v.title} className={`h-1.5 rounded-full transition-all duration-500 ${active === i ? "w-6 bg-biolume" : "w-1.5 bg-white/20"}`} />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <p className="mr-2 text-tag text-mist">
              0{active + 1} / 0{values.length}
            </p>
            {[
              { d: -1, label: "Previous value", path: "M15 6l-6 6 6 6" },
              { d: 1, label: "Next value", path: "M9 6l6 6-6 6" },
            ].map((b) => (
              <button
                key={b.d}
                type="button"
                aria-label={b.label}
                disabled={active + b.d < 0 || active + b.d >= values.length}
                onClick={() => step(b.d)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-foam transition-[border-color,opacity] hover:border-biolume disabled:opacity-35"
              >
                <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={b.path} />
                </svg>
              </button>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
