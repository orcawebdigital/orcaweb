import { AnimationController } from "@/components/layout/AnimationController";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { OceanMorphLazy } from "@/components/three/LazyScene";
import { contact } from "@/content/site";
import { services } from "@/content/services";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { ContactChannels } from "@/components/forms/ContactChannels";

export const metadata = pageMeta({
  title: "Let’s Discuss",
  description: contact.discuss.body,
  path: "/lets-discuss/",
  imageAlt: "product marketing",
});

export default function LetsDiscussPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Let’s Discuss", path: "/lets-discuss/" }])} />
      <OceanMorphLazy />
      <PageHero
        eyebrow={contact.discuss.eyebrow}
        title={contact.discuss.heading}
        intro={contact.discuss.body}
        crumbs={[{ name: "Let’s Discuss", href: "/lets-discuss/" }]}
        morph={{ key: "page-discuss", colors: ["#1e3a8a", "#60a5fa", "#bae6fd"] }}
      >
        <p data-reveal="up" data-delay="0.4" className="mt-5 max-w-2xl text-h4 text-biolume">
          {contact.discuss.sub}
        </p>
      </PageHero>
      <section className="pb-[clamp(3.25rem,2rem+3.6vw,6rem)]" aria-label="Schedule a call form">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div data-reveal="up" className="glass rounded-panel p-5 md:p-10">
            <ContactForm source="lets-discuss" serviceOptions={services.map((s) => s.fullTitle)} />
          </div>
          <div data-reveal="up">
            <ContactChannels />
          </div>
        </div>
      </section>
      <AnimationController />
    </>
  );
}
