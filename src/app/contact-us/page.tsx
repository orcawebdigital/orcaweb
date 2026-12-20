import { AnimationController } from "@/components/layout/AnimationController";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { OceanMorphLazy } from "@/components/three/LazyScene";
import { Eyebrow, Glow } from "@/components/ui/Section";
import { contact } from "@/content/site";
import { ContactChannels } from "@/components/forms/ContactChannels";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description: contact.metaDescription,
  path: "/contact-us/",
  imageAlt: "digital marketing indore",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact-us/" }])} />
      <OceanMorphLazy />
      <PageHero
        eyebrow="Contact Us"
        title={contact.heading}
        intro={contact.metaDescription}
        crumbs={[{ name: "Contact Us", href: "/contact-us/" }]}
        morph={{ key: "page-contact", colors: ["#0e7490", "#22d3ee", "#a5f3fc"] }}
      />

      <section className="relative pb-[clamp(3.25rem,2rem+3.6vw,6rem)]" aria-labelledby="form-heading">
        <Glow className="right-0 top-0 h-[40vw] w-[40vw] bg-marine/20" />
        <div className="container-x grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div data-reveal="up" className="glass rounded-panel p-5 md:p-10">
            <h2 id="form-heading" className="max-w-[34ch] text-h3 text-white">
              {contact.formIntro}
            </h2>
            <div className="mt-6 md:mt-8">
              <ContactForm source="contact" />
            </div>
          </div>
          <div className="lg:pt-10">
            <Eyebrow>{contact.direct.eyebrow}</Eyebrow>
            <h2 data-split="words" className="mt-5 text-h2">
              {contact.direct.heading}
            </h2>
            <p data-reveal="up" className="mt-4 text-copy text-mist">
              {contact.direct.body}
            </p>
            <div data-reveal="up" className="mt-7">
              <ContactChannels />
            </div>
          </div>
        </div>
      </section>
      <AnimationController />
    </>
  );
}
