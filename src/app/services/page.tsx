import { AnimationController } from "@/components/layout/AnimationController";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/Shared";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { OceanMorphLazy } from "@/components/three/LazyScene";
import { servicePath, services, servicesPage } from "@/content/services";
import { JsonLd, abs, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description:
    "We are a full-service digital agency delivering end-to-end digital solutions under one roof, combining branding, development, advertising, and performance marketing.",
  path: "/services/",
  imageAlt: "digital marketing services indore",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: servicesPage.listHeading,
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.fullTitle, url: abs(servicePath(s.slug)) })),
        }}
      />
      <OceanMorphLazy />
      <PageHero eyebrow={servicesPage.eyebrow} title={servicesPage.heading} intro={servicesPage.intro} crumbs={[{ name: "Services", href: "/services/" }]} orca />

      <section className="relative pb-[clamp(3.25rem,2rem+3.6vw,6rem)]" aria-labelledby="services-list">
        <div className="container-x">
          <h2 id="services-list" data-split="words" className="section-head text-h2">
            {servicesPage.listHeading}
          </h2>
          <ServicesShowcase services={services} />
        </div>
      </section>

      <CtaSection heading={servicesPage.ctaHeading} body="Let’s build a brand that people trust, remember, and choose." />
      <AnimationController />
    </>
  );
}
