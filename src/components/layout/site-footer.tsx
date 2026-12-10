import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { CurrentYear } from "@/components/layout/current-year";
import { OrbitRings, Sparkle } from "@/components/brand/orbit-rings";
import { SocialIcon, type SocialKey } from "@/components/brand/social-icons";
import { CtaLink } from "@/components/ui/cta";
import { footerNav } from "@/config/navigation";
import { orTBA, site } from "@/config/site";

function FooterColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow text-gold-soft/90">{title}</h2>
      <ul className="mt-6 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-underline text-[0.9375rem] text-ivory/65 transition-colors hover:text-ivory">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const socials = (Object.entries(site.social) as [SocialKey, string | null][]).filter(([, url]) => !!url);

  return (
    <footer className="starfield relative isolate overflow-hidden bg-navy text-ivory">
      <OrbitRings tone="light" className="absolute -top-64 -right-64 -z-10 size-[54rem] opacity-50" />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 -z-10 size-[36rem] rounded-full bg-royal/25 blur-[140px]"
      />

      {/* Closing statement */}
      <div className="container-x grid gap-12 border-b border-white/10 pt-24 pb-16 md:pt-32 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3 text-gold-soft">
            <Sparkle className="size-3 text-gold" /> {site.tagline}
          </p>
          <p className="mt-6 max-w-[16ch] font-display text-headline font-semibold text-ivory">
            Every great journey begins with <span className="text-gold-gradient">a single question.</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <CtaLink href="/admissions" variant="gold" size="lg">
            Admission enquiry
          </CtaLink>
          <CtaLink href="/contact" variant="outline-light" size="lg">
            Contact us
          </CtaLink>
        </div>
      </div>

      {/* Navigation + contact */}
      <div className="container-x grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/60">{site.description}</p>
          <div className="mt-8 border-l border-gold/40 pl-5">
            <p lang="sa" className="font-sanskrit text-2xl text-gold-soft">
              {site.motto.devanagari}
            </p>
            <p className="mt-1 text-sm text-ivory/50 italic">
              {site.motto.transliteration} — {site.motto.meaning}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          <FooterColumn title="School" links={footerNav.school} />
          <FooterColumn title="Academics" links={footerNav.academics} />
          <FooterColumn title="Student life" links={footerNav.life} />
        </div>

        <div className="lg:col-span-3">
          <FooterColumn title="Admissions" links={footerNav.admissions} />
          <address className="mt-10 space-y-3 text-[0.9375rem] text-ivory/65 not-italic">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              {orTBA(site.contact.address)}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
              {site.contact.phone ? (
                <a href={`tel:${site.contact.phone}`} className="link-underline">
                  {site.contact.phone}
                </a>
              ) : (
                orTBA(null)
              )}
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
              {site.contact.email ? (
                <a href={`mailto:${site.contact.email}`} className="link-underline">
                  {site.contact.email}
                </a>
              ) : (
                orTBA(null)
              )}
            </p>
            <p className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
              {site.contact.officeHours}
            </p>
          </address>
          <div className="mt-8">
            {socials.length > 0 ? (
              <ul className="flex gap-2">
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Navira on ${key}`}
                      className="grid size-10 place-items-center rounded-full border border-white/15 text-ivory/75 transition-colors hover:border-gold hover:text-gold"
                    >
                      <SocialIcon name={key} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ivory/45">Official social channels will be listed here at launch.</p>
            )}
          </div>
        </div>
      </div>

      {/* Wordmark band */}
      <div aria-hidden className="container-x select-none">
        <p className="bg-gradient-to-b from-white/[0.09] to-transparent bg-clip-text text-center font-display text-[22vw] leading-[0.8] font-semibold tracking-[-0.06em] text-transparent">
          NAVIRA
        </p>
      </div>

      <div className="container-x flex flex-col gap-4 border-t border-white/10 py-8 text-[0.8125rem] text-ivory/45 md:flex-row md:items-center md:justify-between">
        <p>
          © <CurrentYear fallback={site.copyrightYear} /> {site.name}. All rights reserved.
        </p>
        {site.conceptMode && <p className="max-w-2xl md:text-right">{site.conceptNotice}</p>}
      </div>
    </footer>
  );
}
