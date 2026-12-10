import { Check, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";

import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { LinkCards, PendingNote, Section } from "@/components/sections/shared/blocks";
import { FaqList } from "@/components/sections/shared/faq-list";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { SectionIntro } from "@/components/ui/section-intro";
import { orTBA, site } from "@/config/site";
import { admissionSteps, faqs, importantInfo } from "@/content/school";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Begin your child's journey at Navira International School. Submit an admission enquiry online.",
  alternates: { canonical: "/admissions" },
};

const reasons = [
  "One continuous journey from the early years to Grade 12",
  "Concept-first academics with personal attention",
  "Rich programmes in sport, arts, culture and technology",
  "Rooted in Indian values, prepared for a global future",
  "A safe, caring campus where every child is known",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        id="admissions-page-title"
        eyebrow={`Admissions${site.facts.academicYear ? ` · ${site.facts.academicYear}` : ""}`}
        title={["Your child's journey", "begins here."]}
        goldLine={1}
        lede="A simple, personal admissions process. Tell us about your child, and our admissions team will guide you through every step."
        crumbs={[{ label: "Admissions" }]}
        image="heroGroup"
        secondaryImage="stagePreprimary"
      >
        <div className="flex flex-wrap gap-3">
          <CtaLink href="#enquire">Start your enquiry</CtaLink>
          <CtaLink href="/admissions/process" variant="outline">
            Admission process
          </CtaLink>
        </div>
      </PageHero>

      <Section labelledBy="admissions-why">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="admissions-why" eyebrow="Why Navira" title="What your child can expect." />
          </div>
          <RevealGroup as="ul" className="lg:col-span-7">
            {reasons.map((r) => (
              <RevealItem as="li" key={r} className="flex items-start gap-4 border-t border-midnight/10 py-5 last:border-b">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-midnight text-gold">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span className="font-display text-[1.15rem] text-midnight">{r}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <section id="enquire" aria-labelledby="admissions-enquire" className="section-y scroll-mt-24 bg-ivory">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionIntro
                id="admissions-enquire"
                eyebrow="Admission enquiry"
                title="Tell us about your child."
                titleClassName="text-title"
                lede="It takes about two minutes. We'll be in touch with next steps."
              />
              <ol className="mt-10 space-y-4">
                {admissionSteps.map((s, i) => (
                  <li key={s.title} className="flex items-center gap-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-midnight/12 bg-white font-display text-xs font-semibold text-midnight">
                      {i + 1}
                    </span>
                    <span className="font-display text-midnight">{s.title}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-10 space-y-3 border-t border-midnight/10 pt-8 text-[0.95rem] text-haze">
                <p className="flex items-center gap-3">
                  <Phone className="size-4 text-gold-deep" /> {orTBA(site.contact.admissionsPhone)}
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="size-4 text-gold-deep" /> {orTBA(site.contact.admissionsEmail)}
                </p>
              </div>
            </div>
          </div>
          <Reveal className="lg:col-span-8">
            <div className="rounded-[2rem] border border-midnight/8 bg-white p-6 shadow-[0_40px_80px_-50px_rgb(7_27_58/0.35)] sm:p-10 lg:p-12">
              <EnquiryForm />
            </div>
            <ul className="mt-8 space-y-2">
              {importantInfo.map((i) => (
                <li key={i} className="flex gap-3 text-sm text-haze">
                  <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                  {i}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Section labelledBy="admissions-faq">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro id="admissions-faq" eyebrow="FAQs" title="Questions parents ask." titleClassName="text-title" />
            <Reveal className="mt-8">
              <CtaLink href="/faqs" variant="outline">
                All FAQs
              </CtaLink>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8">
            <FaqList items={faqs.filter((f) => f.group === "Admissions")} />
          </Reveal>
        </div>
        <Reveal className="mt-14">
          <PendingNote>{site.facts.affiliationNote}</PendingNote>
        </Reveal>
      </Section>

      <Section tone="ivory">
        <LinkCards
          links={[
            { label: "Admission Process", href: "/admissions/process", body: "Steps, documents and timelines.", image: "classroom" },
            { label: "Academics", href: "/academics", body: "Explore the six learning stages.", image: "stageMiddle" },
            { label: "Contact Us", href: "/contact", body: "Reach the school office.", image: "library" },
          ]}
        />
      </Section>
    </>
  );
}
