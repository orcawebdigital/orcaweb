"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/layout/SmoothScroll";
import { servicePath, type Service } from "@/content/services";
import { ScrollTrigger } from "@/lib/gsap";
import { ServiceStage } from "./ServiceStage";

/**
 * Landing page services: the whole block holds still on screen while the reader scrolls, and each
 * service gets its own stretch of scroll. Nothing slides past, so one icon has time to flow into the
 * next. Large screens show the list beside the icon; phones and tablets show one service at a time.
 */
export function ServicesPreview({ services }: { services: Service[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const lenis = useLenis();
  const n = services.length;

  useEffect(() => {
    let last = 0;
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => {
        const i = Math.min(n - 1, Math.floor(s.progress * n));
        // only when the step changes, so hovering a title is not overruled by a small scroll
        if (i !== last) setActive((last = i));
      },
    });
    return () => st.kill();
  }, [n]);

  /** scroll to the middle of a service's stretch */
  const go = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / n) * (el.offsetHeight - window.innerHeight);
    if (lenis) lenis.scrollTo(top, { duration: 1.1 });
    else window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div ref={wrap} data-morph-zone="services" className="relative" style={{ height: `${100 + n * 50}svh` }}>
      <div className="sticky top-[var(--nav-h)] flex h-[calc(100svh-var(--nav-h))] flex-col justify-center gap-6 py-4 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-20 lg:py-6">
        <ServiceStage service={services[active]} n={active + 1} total={n} className="h-[46%] w-full shrink-0 md:h-[52%] lg:h-full lg:max-h-[42rem]" />

        {/* below lg the items share one grid cell and cross-fade; from lg they are a list */}
        <ol className="grid lg:block lg:border-t lg:border-white/10">
          {services.map((s, i) => {
            const on = active === i;
            return (
              <li
                key={s.slug}
                className={`max-lg:[grid-area:1/1] max-lg:transition-[opacity,translate,visibility] max-lg:duration-500 lg:border-b lg:border-white/10 ${
                  on ? "max-lg:delay-150" : "max-lg:invisible max-lg:translate-y-3 max-lg:opacity-0"
                }`}
              >
                <Link
                  href={servicePath(s.slug)}
                  // real mouse movement only: rows shifting under a resting cursor must not select
                  onPointerMove={(e) => e.pointerType === "mouse" && (e.movementX || e.movementY) && setActive(i)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(i)}
                  className="group block lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-7 lg:py-[clamp(0.85rem,2.1svh,1.4rem)]"
                >
                  <span className={`hidden font-[family-name:var(--font-mono)] text-xs tabular-nums transition-colors duration-500 lg:block ${on ? "text-biolume" : "text-haze"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="block min-w-0">
                    <span className={`block text-h2 transition-colors duration-500 lg:text-h3 ${on ? "text-white" : "text-foam/55 group-hover:text-foam/85"}`}>{s.title}</span>
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-expo)] ${
                        on ? "grid-rows-[1fr] opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0"
                      }`}
                    >
                      <span className="min-h-0 overflow-hidden">
                        <span className="block max-w-xl pt-3 text-copy text-mist">{s.short}</span>
                      </span>
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-biolume lg:hidden">
                      Learn more <span aria-hidden>→</span>
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`hidden h-11 w-11 place-items-center rounded-full border transition-all duration-500 group-hover:rotate-45 lg:grid ${
                      on ? "border-biolume bg-sea/20 text-white" : "border-white/15 text-mist"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        {/* phones and tablets: where you are, and a way to jump */}
        <div className="-my-2 flex gap-1.5 lg:hidden">
          {services.map((s, i) => (
            <button key={s.slug} type="button" onClick={() => go(i)} aria-label={`Show ${s.title}`} aria-current={active === i || undefined} className="flex h-11 flex-1 items-center">
              <span className={`h-1 w-full rounded-full transition-colors duration-500 ${i <= active ? "bg-biolume" : "bg-white/15"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
