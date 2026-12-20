import Image from "next/image";
import Link from "next/link";
import { LazyScene } from "@/components/three/LazyScene";
import { MagneticButton, Arrow } from "@/components/ui/Magnetic";
import { Eyebrow } from "@/components/ui/Section";
import { CertMarquee } from "./CertMarquee";
import { featuredImage, formatDate, postPath, readingTime, type Post } from "@/content/blog";
import type { Block } from "@/content/services";

/* ───────────── Blog card ───────────── */
/** Phones: small square thumb beside the text. Larger screens: image on top (or, `large`, beside the text). */
export function BlogCard({ post, large = false }: { post: Post; large?: boolean }) {
  return (
    <article data-stagger-item className="group relative h-full">
      <Link
        href={postPath(post.slug)}
        className={`grid h-full grid-cols-[6.5rem_minmax(0,1fr)] content-start items-start gap-4 sm:grid-cols-[9rem_minmax(0,1fr)] ${
          large ? "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-10 lg:gap-16" : "md:grid-cols-1 md:gap-5"
        }`}
      >
        <div className="relative aspect-square overflow-hidden rounded-card border border-white/[0.07] md:aspect-[16/10]">
          <Image
            src={featuredImage}
            alt={post.title}
            fill
            loading={large ? "eager" : "lazy"}
            sizes={large ? "(min-width:768px) 58vw, 9rem" : "(min-width:768px) 33vw, 9rem"}
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.06]"
          />
          {/* every post uses the live site's one featured image, shown as-is (blue) on every card */}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-abyss/60 px-3 py-1 text-tag text-foam backdrop-blur max-md:hidden">
            {post.category}
          </span>
          <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-abyss opacity-0 transition-all duration-700 ease-[var(--ease-expo)] group-hover:rotate-45 group-hover:opacity-100 max-md:hidden">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <div className="min-w-0">
          {large && <p className="mb-4 text-eyebrow text-biolume max-md:hidden">Featured</p>}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-tag text-mist">
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            <span aria-hidden className="h-1 w-1 rounded-full bg-biolume" />
            <span>{readingTime(post)} min read</span>
          </div>
          <h3 className={`mt-2 line-clamp-3 text-white transition-colors group-hover:text-biolume md:mt-3 ${large ? "text-h4 md:line-clamp-none md:text-h2" : "text-h4 md:text-h3"}`}>{post.title}</h3>
          <p className={`mt-3 text-mist max-md:hidden ${large ? "line-clamp-5 text-copy" : "line-clamp-3 text-sm leading-relaxed"}`}>
            {large ? post.summary || post.excerpt : post.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}

/* ───────────── Closing CTA ───────────── */
export function CtaSection({
  heading = "Ready to Dominate the Digital Ocean?",
  body = "Let’s build a brand that people trust, remember, and choose.",
  primary = { label: "Get Started", href: "/contact-us/" },
}: {
  heading?: string;
  body?: string;
  primary?: { label: string; href: string };
}) {
  return (
    <section className="relative isolate overflow-hidden py-[clamp(5rem,3rem+6vw,9rem)]" aria-labelledby="cta-heading">
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(60%_60%_at_50%_55%,rgba(8,145,178,0.45),transparent_70%)]" />
      {/* the vortex swirls around the copy: it is faded out where the text sits */}
      <LazyScene
        variant="cta"
        className="absolute inset-0 -z-10 [mask-image:radial-gradient(75%_52%,rgb(0_0_0/0.06)_62%,#000_100%)] lg:[mask-image:radial-gradient(38%_52%,rgb(0_0_0/0.06)_62%,#000_100%)]"
      />
      <div className="container-x relative text-center">
        <Eyebrow center>Let’s build together</Eyebrow>
        <h2 id="cta-heading" data-split="chars" className="mx-auto mt-5 max-w-[22ch] text-h1">
          {heading}
        </h2>
        <p data-reveal="up" className="mx-auto mt-5 max-w-xl text-lead text-foam/80">
          {body}
        </p>
        <div data-reveal="up" data-delay="0.15" className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10">
          <MagneticButton href={primary.href} size="lg">
            {primary.label} <Arrow />
          </MagneticButton>
          <MagneticButton href="/lets-discuss/" variant="ghost" size="lg">
            Schedule a call
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Core values (client component: tracks the current value) ───────────── */
export { ValuesStack } from "./ValuesStack";

/* ───────────── Certifications ───────────── */
export function Certifications({ index = "04" }: { index?: string }) {
  return (
    <section className="relative section-y" aria-labelledby="cert-heading">
      <div className="container-x">
        <Eyebrow index={index}>We Are Certified</Eyebrow>
        <h2 id="cert-heading" data-split="words" className="section-head mt-5 max-w-[30ch] text-h2">
          Your Certified & Trusted Digital Partner
        </h2>
        <CertMarquee />
      </div>
    </section>
  );
}

/** Anchor for an article heading (linked from "In this article"). */
export const headingId = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* ───────────── Rich text renderer for crawled content blocks ───────────── */
export function Blocks({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: number) => {
    if (list.length) {
      out.push(
        <ul key={`ul-${key}`}>
          {list.map((x, j) => (
            <li key={j}>{x}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  blocks.forEach((b, i) => {
    if (b.t === "li") {
      list.push(b.x);
      return;
    }
    flush(i);
    if (b.t === "table") {
      const [head, ...rows] = b.rows;
      out.push(
        <div key={i} className="overflow-x-auto rounded-card border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-sea/15 text-white">
              <tr>
                {head.map((h) => (
                  <th key={h} scope="col" className="px-5 py-4 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, k) => (
                <tr key={k} className="border-t border-white/10">
                  {r.map((c, m) => (
                    <td key={m} className="px-5 py-3.5">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
    } else if (b.t === "h2") out.push(<h2 key={i} id={headingId(b.x)} className="scroll-mt-28">{b.x}</h2>);
    else if (b.t === "h3") out.push(<h3 key={i}>{b.x}</h3>);
    else out.push(<p key={i}>{b.x}</p>);
  });
  flush(blocks.length);
  return <>{out}</>;
}
