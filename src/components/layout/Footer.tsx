import Link from "next/link";
import { navItems, site } from "@/content/site";
import { getSettings } from "@/lib/settings/settings";
import { phoneHref, whatsappHref } from "@/lib/settings/settings-shared";
import { Logo } from "@/components/ui/Logo";

export async function Footer() {
  const { contact, site: siteSettings } = await getSettings();
  const nav = navItems(siteSettings.clientsPage);
  return (
    <footer data-site-chrome className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[linear-gradient(180deg,#020910,#03111c)] pt-14 md:pt-20">
      <div aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-[420px] w-[80vw] -translate-x-1/2 rounded-full bg-marine/25 blur-[120px]" />
      <div className="container-x grid gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12 lg:grid-cols-[1.25fr_1fr_1fr] lg:gap-16">
        <div className="space-y-5 md:col-span-2 lg:col-span-1">
          <Logo priority={false} />
          <p className="max-w-sm text-sm leading-relaxed text-mist">
            <span className="block font-semibold text-foam">Dominate the Digital Ocean</span>
            {contact.footerBlurb}
          </p>
          <ul className="flex flex-wrap gap-2">
            {contact.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center rounded-full border border-white/12 px-4 text-xs text-mist transition-colors hover:border-biolume hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-eyebrow mb-5 text-biolume">Quick Links</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-[0.9375rem]">
            {[...nav, { label: "Let’s Discuss", href: "/lets-discuss/" }, { label: "Privacy Policy", href: "/privacy-policy/" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline inline-block py-1.5 text-foam/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-eyebrow mb-5 text-biolume">Stay Tuned With Us</h2>
          <ul className="space-y-1">
            {contact.emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="link-underline inline-block py-1.5 text-[0.9375rem] text-foam hover:text-white md:text-base">
                  {e}
                </a>
              </li>
            ))}
            {contact.phones.map((p) => (
              <li key={p}>
                <a href={phoneHref(p)} className="link-underline inline-block py-1.5 text-[0.9375rem] text-foam hover:text-white md:text-base">
                  {p}
                </a>
              </li>
            ))}
            {contact.whatsapp && (
              <li>
                <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-1.5 text-[0.9375rem] text-mist hover:text-white">
                  Chat on WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* filled, not stroked: the variable display face has overlapping strokes that an outline exposes */}
      <div aria-hidden className="container-x mt-10 select-none overflow-hidden md:mt-12">
        <p className="text-display translate-y-[16%] whitespace-nowrap bg-[linear-gradient(180deg,rgba(103,232,249,0.2),rgba(103,232,249,0.02)_85%)] bg-clip-text text-center text-[clamp(3rem,15.5vw,15rem)] leading-none text-transparent">
          ORCAWEB
        </p>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col items-center justify-between gap-2 pb-20 pt-6 text-center text-xs text-haze md:flex-row md:py-7 md:pr-[calc(var(--gutter)+4rem)] md:text-left">
          <p>© ORCAWEB DIGITAL. All Rights Reserved</p>
          <p className="text-tag">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

/** Floating WhatsApp button (present on every page of the live site). */
export async function WhatsAppFab() {
  const { contact } = await getSettings();
  if (!contact.whatsapp) return null;
  return (
    <a
      data-site-chrome
      href={whatsappHref(contact.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ORCAWEB DIGITAL on WhatsApp"
      className="fixed bottom-4 right-4 z-40 grid h-12 w-12 md:bottom-5 md:right-5 md:h-14 md:w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_-8px_rgba(37,211,102,0.7)] transition-transform duration-500 hover:scale-110"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 md:h-7 md:w-7" fill="currentColor" aria-hidden>
        <path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.6 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4h.1c6.5 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.3ZM12 21.7c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.9-9.8 2.6 0 5.1 1 7 2.9a9.7 9.7 0 0 1 2.9 7c0 5.4-4.5 9.8-9.9 9.8Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5c0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z" />
      </svg>
    </a>
  );
}
