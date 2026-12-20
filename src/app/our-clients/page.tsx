import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { AnimationController } from "@/components/layout/AnimationController";
import { ClientGrid } from "@/components/sections/ClientGrid";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/Shared";
import { getPublicClients } from "@/lib/clients/clients";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/settings/settings";

export const metadata = pageMeta({
  title: "Our Clients",
  description: "Brands that trust ORCAWEB DIGITAL with their digital marketing, branding, advertising and growth.",
  path: "/our-clients/",
});

/** The full client list. Switched on/off in /admin → Settings; logos are managed in /admin → Clients. */
export default async function OurClientsPage() {
  const { site, home } = await getSettings();
  if (!site.clientsPage) notFound();

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Our Clients", path: "/our-clients/" }])} />
      <PageHero
        eyebrow="Our Clients"
        title="Brands We’ve Worked With"
        intro="Brands that trust ORCAWEB DIGITAL to grow, engage, and lead online. Tap a logo to see the work."
        crumbs={[{ name: "Our Clients", href: "/our-clients/" }]}
        orca
      />
      <section className="relative pb-[clamp(3.25rem,2rem+3.6vw,6rem)]" aria-label="Client logos">
        <div className="container-x">
          {/* streamed per request so it always shows the live list from the admin panel */}
          <Suspense fallback={<div className="h-64" />}>
            <Grid />
          </Suspense>
        </div>
      </section>
      <CtaSection heading={home.ctaHeading} body={home.ctaBody} />
      <AnimationController />
    </>
  );
}

async function Grid() {
  await connection();
  const clients = await getPublicClients();
  if (!clients.length) return <p className="rounded-card border border-dashed border-white/15 p-12 text-center text-mist">Our client list is being updated. Check back soon.</p>;
  return <ClientGrid clients={clients} />;
}
