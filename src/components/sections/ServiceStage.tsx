import Link from "next/link";
import { categories, servicePath, type Service } from "@/content/services";

/** The panel where the page's particle layer (OceanMorph) forms the current service's icon. */
export function ServiceStage({ service, n, total, className = "" }: { service: Service; n: number; total: number; className?: string }) {
  const cat = categories[service.category];
  return (
    <div className={`relative overflow-hidden rounded-panel border border-white/[0.07] bg-[radial-gradient(80%_70%_at_50%_50%,rgba(12,74,110,0.35),transparent_70%)] ${className}`}>
      <div
        aria-hidden
        className="absolute inset-0 transition-[background] duration-1000"
        style={{ background: `radial-gradient(55% 50% at 50% 45%, ${cat.colors[1]}2e, transparent 70%)` }}
      />
      <div
        aria-hidden
        data-morph="services"
        data-key={service.slug}
        data-colors={cat.colors.join(",")}
        className="absolute inset-x-0 bottom-10 top-2 lg:bottom-24 lg:top-6"
      />
      <Link
        href={servicePath(service.slug)}
        aria-label={`Open ${service.title}`}
        className="absolute inset-0 z-[1] rounded-[inherit] focus-visible:outline-2 focus-visible:outline-biolume"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-8">
        <p key={service.slug} className="animate-[stage-in_0.7s_var(--ease-expo)_both] text-h3 text-white max-lg:invisible">
          {service.title}
        </p>
        <p className="shrink-0 font-[family-name:var(--font-mono)] text-xl font-light leading-none tabular-nums text-white/90 lg:text-4xl">
          {String(n).padStart(2, "0")}
          <span className="text-xs text-mist lg:text-lg">/{String(total).padStart(2, "0")}</span>
        </p>
      </div>
    </div>
  );
}
