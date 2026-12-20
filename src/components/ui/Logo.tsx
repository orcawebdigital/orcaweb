import Image from "next/image";
import emblem from "../../../public/brand/cropped-favicon.png";

/**
 * ORCAWEB DIGITAL lockup, as on the brand banner: the orca/"W" emblem, the name on one
 * line in a silver gradient, and the tagline "Dominate the Digital Ocean" beneath it.
 */
export function Logo({ className = "", priority = true }: { className?: string; priority?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={emblem}
        alt=""
        width={56}
        height={56}
        priority={priority}
        sizes="56px"
        className="h-10 w-10 drop-shadow-[0_0_14px_rgba(125,211,252,0.25)] sm:h-12 sm:w-12"
      />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="bg-[linear-gradient(180deg,#ffffff_0%,#e3edf3_55%,#a9bccb_100%)] bg-clip-text font-sans text-base font-extrabold tracking-[0.01em] text-transparent sm:text-[1.1875rem]">
          ORCAWEB DIGITAL
        </span>
        <span className="mt-1 font-sans text-[0.53rem] font-medium uppercase tracking-[0.07em] text-foam/85 sm:text-[0.63rem]">
          Dominate the Digital Ocean
        </span>
      </span>
    </span>
  );
}
