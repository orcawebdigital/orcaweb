import { AnimationController } from "@/components/layout/AnimationController";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { CtaSection, ValuesStack } from "@/components/sections/Shared";
import { LazyScene } from "@/components/three/LazyScene";
import { ReadMore } from "@/components/ui/ReadMore";
import { OrcaSpot } from "@/components/sections/OrcaVideo";
import { MagneticButton, Arrow } from "@/components/ui/Magnetic";
import { Eyebrow, Glow, Marquee } from "@/components/ui/Section";
import { about, founder, processAbout, site } from "@/content/site";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import founderImg from "../../../public/brand/founder-owd.png";

export const metadata = pageMeta({
  title: "About",
  description: about.metaDescription,
  path: "/about/",
  image: "/brand/founder-owd.png",
  imageAlt: "sarthak soni",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about/" }])} />
      <PageHero eyebrow="About" title="ORCAWEB DIGITAL" crumbs={[{ name: "About", href: "/about/" }]} intro={about.whoWeAre.body} orca />

      {/* Who we are */}
      <section className="relative section-y" aria-labelledby="who-heading">
        <div className="container-x">
          <Eyebrow index="01">Who We Are</Eyebrow>
          <h2 id="who-heading" data-split="words" className="mt-5 max-w-[36ch] text-h2">
            {about.whoWeAre.heading}
          </h2>
        </div>
      </section>

      {/* Founder */}
      <section className="relative section-y" aria-labelledby="founder-heading">
        <Glow className="left-[5%] top-[20%] h-[30vw] w-[30vw] bg-sea/25" />
        <div className="container-x grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:gap-20">
          <div data-reveal="clip" className="relative w-full max-w-sm overflow-hidden rounded-panel border max-md:mx-auto md:max-w-none border-white/10 bg-[linear-gradient(160deg,#06304a,#03121e)]">
            <Image src={founderImg} alt={`${founder.name}, ${founder.role}`} sizes="(min-width:1024px) 36vw, 90vw" className="h-auto w-full" placeholder="blur" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-abyss/90 to-transparent" />
            <ul className="absolute bottom-5 left-5 flex gap-2">
              {founder.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center rounded-full border border-white/20 bg-abyss/60 px-4 text-xs text-foam backdrop-blur transition-colors hover:border-biolume">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow index="02">{founder.role}</Eyebrow>
            <h2 id="founder-heading" data-split="chars" className="mt-5 text-h2">
              {founder.name}
            </h2>
            <ReadMore fold="max-md:max-h-44" className="mt-5 md:mt-7">
              <p data-reveal="up" className="text-lead text-foam/85">
                {founder.bio}
              </p>
            </ReadMore>
          </div>
        </div>
      </section>

      {/* Philosophy + values */}
      <ValuesStack intro={about.philosophy} index="03" />

      {/* Process */}
      <section className="relative section-y" aria-labelledby="process-heading">
        <div className="container-x">
          <Eyebrow index="04">Our Process</Eyebrow>
          <h2 id="process-heading" data-split="words" className="section-head mt-5 max-w-[30ch] text-h2">
            Our proven process turns ideas into performance and strategy into measurable growth.
          </h2>
          <ProcessJourney steps={processAbout} />
        </div>
      </section>

      {/* Team */}
      <section className="relative section-y" aria-labelledby="team-heading">
        <div className="container-x">
          <div className="section-head grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-8">
            <div>
              <Eyebrow index="05">Our Team</Eyebrow>
              <h2 id="team-heading" data-split="words" className="mt-5 text-h2">
                {about.team.heading}
              </h2>
            </div>
            <p data-reveal="up" className="max-w-md text-copy text-mist lg:justify-self-end">
              {about.team.intro}
            </p>
          </div>
          {/* phones: swipe sideways instead of eight stacked cards */}
          <ul data-stagger className="grid gap-3 max-sm:-mx-[var(--gutter)] max-sm:snap-x max-sm:snap-mandatory max-sm:auto-cols-[78%] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:scroll-px-[var(--gutter)] max-sm:px-[var(--gutter)] max-sm:[scrollbar-width:none] sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {about.team.roles.map((r, i) => (
              <li key={r.title} data-stagger-item className="group relative snap-start overflow-hidden rounded-card border border-white/[0.08] bg-white/[0.03] p-6 transition-colors duration-500 hover:border-biolume/40 md:p-7">
                <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-biolume to-tide transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
                <span className="text-tag text-biolume">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-h4 text-white md:mt-5">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{r.body}</p>
              </li>
            ))}
          </ul>
          <p data-reveal="up" className="mt-6 inline-flex h-11 items-center gap-3 rounded-full border border-white/12 px-5 text-sm text-foam">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-[pulse-ring_2s_ease-out_infinite] rounded-full bg-emerald-400" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {about.team.support}
          </p>
        </div>
      </section>

      {/* Meaning behind ORCA */}
      <section className="relative isolate overflow-hidden section-y" aria-labelledby="orca-heading">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 h-[clamp(15rem,40svh,26rem)] lg:order-1 lg:h-[clamp(24rem,62svh,36rem)]">
            <div aria-hidden className="absolute inset-[18%] rounded-full bg-tide/20 blur-[90px]" />
            <LazyScene variant="hero" className="absolute inset-0" />
            <OrcaSpot className="absolute inset-0 lg:-inset-x-[6%]" />
            <p className="absolute inset-x-0 bottom-0 text-center text-tag text-mist">Intelligence · Coordination · Dominance</p>
          </div>
          <div className="order-1 lg:order-2">
            <Eyebrow index="06">The Meaning Behind ORCA</Eyebrow>
            <h2 id="orca-heading" data-split="words" className="mt-5 text-h2">
              {about.orca.sub}
            </h2>
            <ReadMore fold="max-md:max-h-44" className="mt-5 md:mt-7">
              <div className="space-y-5 text-copy text-mist">
                {about.orca.body.map((p) => (
                  <p key={p} data-reveal="up">
                    {p}
                  </p>
                ))}
              </div>
            </ReadMore>
            <div data-reveal="up" className="mt-7">
              <MagneticButton href={about.orca.link} variant="outline">
                Know more about the name <Arrow />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="relative overflow-hidden section-y" aria-labelledby="tagline-heading">
        <div className="border-y border-white/[0.06] py-5 md:py-6">
          <Marquee items={[site.tagline, site.subTagline]} />
        </div>
        <div className="container-x mt-[clamp(3rem,2rem+3vw,5rem)] grid gap-6 md:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="07">Our Tagline</Eyebrow>
            <h2 id="tagline-heading" data-split="words" className="mt-5 text-h2">
              Dominate the <span className="text-gradient">Digital Ocean</span>
            </h2>
            <p data-reveal="up" className="mt-4 text-h4 text-biolume">
              {site.subTagline}
            </p>
          </div>
          <ReadMore fold="max-md:max-h-44" className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-5 text-copy text-mist">
              {about.tagline.body.map((p) => (
                <p key={p} data-reveal="up">
                  {p}
                </p>
              ))}
            </div>
          </ReadMore>
        </div>

        <div className="container-x mt-10 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
          {[
            { k: "Mission", v: about.mission },
            { k: "Vision", v: about.vision },
          ].map((m, i) => (
            <div
              key={m.k}
              data-reveal="up"
              data-delay={String(i * 0.12)}
              className="group relative overflow-hidden rounded-panel border border-white/[0.08] bg-[linear-gradient(150deg,#072a40,#03121e_65%)] p-6 md:p-10"
            >
              <div aria-hidden className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-aqua/20 blur-[80px] transition-transform duration-1000 group-hover:scale-125" />
              <h3 className="text-eyebrow text-biolume">{m.k}</h3>
              <p className="relative mt-4 max-w-[34ch] text-h3 text-balance text-white md:mt-6">
                {m.v}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CtaSection heading={about.cta} body="Ready to grow your brand and dominate the digital ocean?" primary={{ label: "Contact Us", href: "/contact-us/" }} />
      <AnimationController />
    </>
  );
}
