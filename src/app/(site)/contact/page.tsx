import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

import { OrbitRings } from "@/components/brand/orbit-rings";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { PendingNote, Section } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { SectionIntro } from "@/components/ui/section-intro";
import { orTBA, site, TBA } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Navira International School — admissions, general enquiries and campus visits.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const c = site.contact;
  const cards = [
    { icon: MapPin, label: "Campus address", value: orTBA(c.address), href: null },
    { icon: Phone, label: "School office", value: orTBA(c.phone), href: c.phone ? `tel:${c.phone}` : null },
    { icon: Phone, label: "Admissions", value: orTBA(c.admissionsPhone), href: c.admissionsPhone ? `tel:${c.admissionsPhone}` : null },
    { icon: Mail, label: "Email", value: orTBA(c.email), href: c.email ? `mailto:${c.email}` : null },
    { icon: Clock, label: "Office hours", value: c.officeHours, href: null },
  ];

  return (
    <>
      <PageHero
        id="contact-title"
        eyebrow="Contact Us"
        title={["We'd love to", "hear from you."]}
        goldLine={1}
        lede="Questions about admissions, academics or campus visits? Send us a message and the right person will get back to you."
        crumbs={[{ label: "Contact Us" }]}
      />

      <Section labelledBy="contact-form-title">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul className="grid gap-px overflow-hidden rounded-[1.75rem] border border-midnight/8 bg-midnight/8">
              {cards.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4 bg-white p-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ivory text-royal">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="eyebrow text-haze">{label}</p>
                    {href ? (
                      <a href={href} className="mt-2 block font-display text-lg text-midnight hover:text-royal">
                        {value}
                      </a>
                    ) : (
                      <p className={value === TBA ? "mt-2 font-display text-lg text-haze" : "mt-2 font-display text-lg text-midnight"}>{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <Reveal className="mt-6">
              <PendingNote>Official contact details and campus address will be published here once confirmed.</PendingNote>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7">
            <div className="rounded-[2rem] border border-midnight/8 bg-ivory p-6 sm:p-10 lg:p-12">
              <h2 id="contact-form-title" className="text-title font-semibold text-midnight">
                Send us a message
              </h2>
              <p className="mt-2 mb-8 text-haze">For admissions, you can also use the dedicated enquiry form.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Section>

      <section aria-label="Location" className="bg-white pb-28">
        <div className="container-x">
          {c.mapEmbedUrl ? (
            <iframe
              title={`Map showing ${site.name}`}
              src={c.mapEmbedUrl}
              loading="lazy"
              className="aspect-[16/7] w-full rounded-[2rem] border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="starfield relative isolate flex aspect-[16/9] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-midnight p-8 text-center text-ivory sm:aspect-[16/6]">
              <OrbitRings tone="light" className="absolute top-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2" />
              <span className="grid size-16 place-items-center rounded-full bg-gold text-midnight shadow-[0_0_0_10px_rgb(214_174_98/0.2)]">
                <MapPin className="size-7" />
              </span>
              <SectionIntro
                align="center"
                tone="light"
                eyebrow="Find us"
                title="Campus location coming soon."
                titleClassName="text-title mt-2"
                className="mt-6"
              />
              <CtaLink href="/admissions" variant="gold" className="mt-8">
                Register your interest
              </CtaLink>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
