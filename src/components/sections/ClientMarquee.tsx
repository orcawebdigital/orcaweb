"use client";

import { useEffect, useRef } from "react";
import type { PublicClient } from "@/lib/clients/clients";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { ClientLogo } from "./ClientLogo";
import { Arrow, MagneticButton } from "@/components/ui/Magnetic";
import { Eyebrow } from "@/components/ui/Section";

/**
 * Client logos. A short list sits still, centred, every logo once. From LOOP_MIN logos on the row
 * is wider than its container at every screen size, so it glides sideways (two opposite rows for a
 * long list); the second copy that closes the loop only enters as the first leaves, so a logo is
 * never on screen twice. Scrolling speeds the rows up and flips them with the scroll direction;
 * hovering a row slows it to a stop so a logo is easy to click. Each logo opens its work link.
 */
const LOOP_MIN = 8;

export function ClientMarquee({ clients, index, allHref }: { clients: PublicClient[]; index?: string; allHref?: string }) {
  const root = useRef<HTMLDivElement>(null);

  const loop = clients.length >= LOOP_MIN;
  const rows: PublicClient[][] = clients.length >= LOOP_MIN * 2 ? [clients.filter((_, i) => i % 2 === 0), clients.filter((_, i) => i % 2 === 1)] : [clients];

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // entrance: this section streams in after the page, so it animates itself (the
      // page-wide reveal script would touch it before React hydrates it)
      gsap.from(["[data-clients-head] > *", "[data-client-row]", "[data-clients-all]"], {
        y: 28,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });

      const tracks = gsap.utils.toArray<HTMLElement>("[data-client-track]", el);
      const tweens = tracks.map((t, i) => gsap.fromTo(t, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: t.children.length * 2.4, ease: "none", repeat: -1 }));
      let dir = 1;
      const hovered = new Set<number>();
      const cruise = (i: number) => (hovered.has(i) ? 0 : dir);

      tracks.forEach((t, i) => {
        const wrap = t.parentElement!;
        wrap.addEventListener("pointerenter", () => {
          hovered.add(i);
          gsap.to(tweens[i], { timeScale: 0, duration: 0.8, ease: "power2.out", overwrite: true });
        });
        wrap.addEventListener("pointerleave", () => {
          hovered.delete(i);
          gsap.to(tweens[i], { timeScale: dir, duration: 1, ease: "power2.in", overwrite: true });
        });
      });

      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => tweens.forEach((t) => (self.isActive ? t.resume() : t.pause())),
        onUpdate: (self) => {
          dir = self.direction;
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 4);
          tweens.forEach((t, i) => !hovered.has(i) && gsap.to(t, { timeScale: dir * boost, duration: 0.25, overwrite: true }));
          gsap.delayedCall(0.35, () => tweens.forEach((t, i) => gsap.to(t, { timeScale: cruise(i), duration: 1.2, overwrite: true })));
        },
      });
    }, el);
    return () => ctx.revert();
  }, [clients]);

  const card = (c: PublicClient, copy: boolean, key: string) => (
    <li key={key} aria-hidden={copy || undefined} className="shrink-0 px-2 md:px-3">
      <ClientLogo c={c} copy={copy} />
    </li>
  );

  // the list twice, so that sliding by −50% loops without a seam
  const track = (list: PublicClient[]) => [...list, ...list].map((c, i) => card(c, i >= list.length, `${c.id}-${i}`));

  return (
    <div ref={root}>
      <div data-clients-head className="container-x text-center">
        <Eyebrow index={index} center reveal={false}>
          Our Clients
        </Eyebrow>
        <h2 id="clients-heading" className="section-head mx-auto mt-5 max-w-[30ch] text-h2">
          Brands We’ve Worked With
        </h2>
      </div>
      <div className="container-x space-y-2">
        {loop ? (
          rows.map((list, r) => (
            <div key={r} data-client-row className="overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
              <ul data-client-track className="flex w-max will-change-transform">
                {track(list)}
              </ul>
            </div>
          ))
        ) : (
          <ul data-client-row className="flex flex-wrap justify-center gap-y-4">
            {clients.map((c) => card(c, false, c.id))}
          </ul>
        )}
      </div>
      {allHref && (
        <div data-clients-all className="mt-7 text-center md:mt-9">
          <MagneticButton href={allHref} variant="ghost">
            View all clients <Arrow />
          </MagneticButton>
        </div>
      )}
    </div>
  );
}
