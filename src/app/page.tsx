import { AnimationController } from "@/components/layout/AnimationController";
import Image from "next/image";
import { Hero } from "@/components/sections/Hero";
import emblem from "../../public/brand/cropped-favicon.png";
import { OceanMorphLazy } from "@/components/three/LazyScene";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { Expand, ReadMore } from "@/components/ui/ReadMore";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { BlogCard, Certifications, CtaSection, ValuesStack } from "@/components/sections/Shared";
import { MagneticButton, Arrow } from "@/components/ui/Magnetic";
import { Eyebrow, Glow, Marquee } from "@/components/ui/Section";
import { posts } from "@/content/blog";
import { servicePath, services } from "@/content/services";
import { home, processHome } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/settings/settings";

export const metadata = pageMeta({
  title: "OrcaWeb Digital — Dominate the Digital Ocean | Digital Marketing Agency in Indore",
  absoluteTitle: true,
  description: home.heroLine,
  path: "/",
});

export default async function Home() {
  const { home: h, sections: on } = await getSettings();
  // sections can be switched off in /admin, so number the visible ones in order
  let n = 0;
  const idx = () => String(++n).padStart(2, "0");

  return (
    <>
      <OceanMorphLazy />
      <Hero sub={h.heroLine} />

      <div className="border-y border-white/[0.06] py-5 md:py-6">
        <Marquee items={services.map((s) => ({ label: s.title, href: servicePath(s.slug) }))} />
      </div>

      {/* ── About intro ── */}
      {on.intro && (
        <section id="intro" className="relative section-y" aria-labelledby="intro-heading">
          <Glow className="right-[-5%] top-[8%] h-[36vw] w-[40vw] bg-sea/10" />
          <div className="container-x">
            {/* phones: heading, orca, copy. From lg: copy on the left, the orca in its own space on the right */}
            <div className="grid gap-y-7 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-20">
              <div className="lg:self-end">
                <Eyebrow index={idx()}>{home.whoWeAre.eyebrow}</Eyebrow>
                <h2 id="intro-heading" data-split="words" className="mt-5 max-w-[20ch] text-h2">
                  {h.whoHeading}
                </h2>
              </div>
              {/* the hero's orca swims down here and stays (OrcaVideo) */}
              <div aria-hidden data-orca-rest className="mx-auto aspect-video w-full max-w-2xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center" />
              <div className="max-w-xl">
                <p data-reveal="up" className="text-lead text-foam/85">
                  {h.whoBody[0] ?? h.whoLead}
                </p>
                {h.whoBody.length > 0 && (
                  <Expand more="Read the full story" className="mt-3">
                    <div className="space-y-5 pb-3 pt-2 text-copy text-mist">
                      {[h.whoLead, ...h.whoBody.slice(1)].map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </Expand>
                )}
                <div data-reveal="up" className="mt-5">
                  <MagneticButton href="/about/" variant="outline">
                    Learn More <Arrow />
                  </MagneticButton>
                </div>
              </div>
            </div>

            <div data-reveal="clip" className="relative mt-12 overflow-hidden rounded-panel border border-white/[0.07] bg-[linear-gradient(120deg,#05263a,#05192a_55%,#041c2e)] p-6 md:mt-20 md:p-12 lg:p-14">
              <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-aqua/25 blur-[90px]" />
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:56px_56px]"
              />
              <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div>
                  {/* sonar mark: the orca emblem pinging in deep water */}
                  <div aria-hidden className="sonar relative mb-6 ml-3 mt-3 grid h-14 w-14 place-items-center md:mb-8 md:ml-5 md:mt-4 md:h-16 md:w-16">
                    <span className="sonar__ring" />
                    <span className="sonar__ring sonar__ring--2" />
                    <span className="sonar__ring sonar__ring--3" />
                    <Image src={emblem} alt="" width={44} height={44} className="relative h-8 w-8 md:h-10 md:w-10 drop-shadow-[0_0_14px_rgba(103,232,249,0.45)]" />
                  </div>
                  <h3 data-split="words" className="max-w-[18ch] text-h2">
                    {h.builtHeading}
                  </h3>
                  {/* the three qualities named in the paragraph beside it */}
                  <ul data-stagger className="mt-5 flex flex-wrap gap-2">
                    {["Strategy-led", "Creative", "Performance-driven"].map((t) => (
                      <li key={t} data-stagger-item className="rounded-full border border-biolume/25 bg-sea/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-glacier">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <ReadMore fold="max-md:max-h-36">
                    <p data-reveal="up" className="text-copy text-mist">
                      {h.builtBody}
                    </p>
                  </ReadMore>
                  <div data-reveal="up" className="mt-7">
                    <MagneticButton href="/contact-us/">
                      Get Started <Arrow />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Services ── */}
      {on.services && (
        <section className="relative section-y" aria-labelledby="services-heading">
          <div className="container-x">
            <Eyebrow index={idx()}>Our Services & Expertise</Eyebrow>
            <h2 id="services-heading" data-split="words" className="mt-5 max-w-[30ch] text-h2">
              {h.servicesIntro}
            </h2>
            <ServicesPreview services={services.slice(0, 6)} />
            <div data-reveal="up" className="mt-2 text-center">
              <MagneticButton href="/services/" size="lg">
                View all {services.length} services <Arrow />
              </MagneticButton>
            </div>
          </div>
        </section>
      )}

      {/* ── Why choose ── */}
      {on.why && (
        <section className="relative overflow-hidden section-y" aria-labelledby="why-heading">
          <Glow className="left-1/2 top-1/2 h-[50vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 bg-marine/15" />
          <div className="container-x">
            <Eyebrow index={idx()}>Why Choose ORCAWEB DIGITAL</Eyebrow>
            <h2 id="why-heading" data-split="words" className="section-head mt-5 max-w-[30ch] text-h2">
              {h.whyHeading}
            </h2>
            <ul data-stagger className="grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
              {h.whyPoints.map((p, i) => (
                <li
                  key={p}
                  data-stagger-item
                  className="group relative flex items-center gap-5 overflow-hidden rounded-card border border-white/[0.08] bg-white/[0.03] px-6 py-5 transition-colors duration-500 hover:border-biolume/40 md:flex-col md:items-start md:gap-12 md:p-8"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-sea/20 to-transparent transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-y-100"
                  />
                  <span className="relative text-tag text-biolume">0{i + 1}</span>
                  <p className="relative text-h3 text-white">{p}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {on.certifications && <Certifications index={idx()} />}

      {/* ── Process ── */}
      {on.process && (
        <section className="relative section-y" aria-labelledby="process-heading">
          <div className="container-x">
            <Eyebrow index={idx()}>Our Process</Eyebrow>
            <h2 id="process-heading" data-split="words" className="section-head mt-5 max-w-[30ch] text-h2">
              {h.processHeading}
            </h2>
            <ProcessJourney steps={processHome} />
          </div>
        </section>
      )}

      {/* not numbered: it hides itself while there are no clients, which would leave a gap */}
      {on.clients && <ClientsSection />}

      {on.values && <ValuesStack intro={h.valuesIntro} index={idx()} />}

      {/* ── Blog ── */}
      {on.blog && (
        <section className="relative section-y" aria-labelledby="blog-heading">
          <div className="container-x">
            <div className="section-head flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow index={idx()}>Blog</Eyebrow>
                <h2 id="blog-heading" data-split="words" className="mt-5 max-w-[26ch] text-h2">
                  {h.blogHeading}
                </h2>
              </div>
              <div data-reveal="up">
                <MagneticButton href="/blog/" variant="ghost">
                  Discover More <Arrow />
                </MagneticButton>
              </div>
            </div>
            <div data-stagger className="grid gap-5 md:grid-cols-3 md:gap-6 lg:gap-8">
              {posts.slice(0, 3).map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}


      <CtaSection heading={h.ctaHeading} body={h.ctaBody} />
      <AnimationController />
    </>
  );
}
