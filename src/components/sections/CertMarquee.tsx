import Image from "next/image";
import { certifications } from "@/content/site";

/**
 * Certification logos gliding sideways without end. Each plate is a quarter (or more) of the strip,
 * so five of them are always wider than the strip: the copy that closes the loop only enters as the
 * first one leaves, and a logo is never on screen twice. With reduced motion the strip scrolls by hand.
 */
export function CertMarquee() {
  return (
    <div
      data-reveal="fade"
      className="group overflow-hidden [container-type:inline-size] [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]"
    >
      <ul className="flex w-max animate-[marquee_30s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[...certifications, ...certifications].map((c, i) => {
          const copy = i >= certifications.length;
          return (
            <li key={i} aria-hidden={copy || undefined} className={`w-[46cqw] shrink-0 px-1.5 md:w-[30cqw] md:px-2.5 lg:w-[25cqw] ${copy ? "motion-reduce:hidden" : ""}`}>
              <div className="relative aspect-[2/1] overflow-hidden rounded-card bg-white lg:aspect-[9/4]">
                <Image
                  src={c.src}
                  alt={copy ? "" : `${c.name} certification`}
                  fill
                  sizes="(min-width:1024px) 24vw, (min-width:768px) 30vw, 46vw"
                  className="object-contain p-3 md:p-5"
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
