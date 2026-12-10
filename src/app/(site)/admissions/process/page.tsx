import { FileCheck2 } from "lucide-react";
import type { Metadata } from "next";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FeatureGrid, LinkCards, PendingNote, Section } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { SectionIntro } from "@/components/ui/section-intro";
import { site } from "@/config/site";
import { stages } from "@/content/academics";
import { admissionSteps, importantInfo, requiredDocuments } from "@/content/school";

export const metadata: Metadata = {
  title: "Admission Process",
  description: "Step-by-step admission process, required documents and important information for Navira International School.",
  alternates: { canonical: "/admissions/process" },
};

const stepDetails = [
  ["Online enquiry form", "Acknowledgement with a reference number", "A call from the admissions team"],
  ["Guided campus tour", "Meet educators and ask questions", "Age-appropriate, informal interaction for the child"],
  ["Application form", "Document submission and verification", "Any additional assessments as required by stage"],
  ["Admission decision shared", "Acceptance and fee formalities", "Orientation and settling-in plan"],
];

export default function AdmissionProcessPage() {
  return (
    <>
      <PageHero
        id="process-title"
        eyebrow="Admission Process"
        title={["Four simple steps", "to begin."]}
        goldLine={1}
        lede="Clear, transparent and personal — here is exactly what to expect, from your first enquiry to your child's first day."
        crumbs={[{ label: "Admissions", href: "/admissions" }, { label: "Admission Process" }]}
      >
        <CtaLink href="/admissions#enquire">Start your enquiry</CtaLink>
      </PageHero>

      <Section labelledBy="process-steps">
        <SectionIntro id="process-steps" eyebrow="Step by step" title="How admission works." />
        <RevealGroup as="ol" className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4" stagger={0.1}>
          {admissionSteps.map((s, i) => (
            <RevealItem as="li" key={s.title} className="relative flex flex-col rounded-[1.75rem] border border-midnight/8 bg-ivory p-8">
              <span className="font-display text-[3.5rem] leading-none font-semibold text-midnight/10">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-semibold text-midnight">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-haze">{s.body}</p>
              <ul className="mt-6 space-y-2 border-t border-midnight/8 pt-6">
                {stepDetails[i].map((d) => (
                  <li key={d} className="flex gap-2 text-sm text-midnight">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                    {d}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="midnight" labelledBy="process-docs">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro
              id="process-docs"
              tone="light"
              eyebrow="Required documents"
              title="What to keep ready."
              lede="Original documents will be verified; please keep self-attested copies ready."
            />
          </div>
          <RevealGroup as="ul" className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {requiredDocuments.map((d) => (
              <RevealItem as="li" key={d} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-ivory/85">
                <FileCheck2 className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.5} />
                {d}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="process-stages">
        <SectionIntro
          id="process-stages"
          eyebrow="Stages & age guidance"
          title="Which stage is right for my child?"
          lede="Indicative bands below. Final age criteria will follow the applicable board and state guidelines."
        />
        <FeatureGrid
          className="mt-14"
          items={stages.map((s) => ({ title: s.name, body: `${s.band} · ${s.ages}` }))}
        />
      </Section>

      <Section labelledBy="process-info">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="process-info" eyebrow="Good to know" title="Important information." titleClassName="text-title" />
          </div>
          <Reveal className="space-y-4 lg:col-span-7">
            {importantInfo.map((i) => (
              <p key={i} className="border-t border-midnight/10 pt-4 text-[1.0625rem] text-midnight">
                {i}
              </p>
            ))}
            <PendingNote className="mt-6">{site.facts.affiliationNote}</PendingNote>
          </Reveal>
        </div>
      </Section>

      <Section tone="ivory">
        <LinkCards
          links={[
            { label: "Admission enquiry", href: "/admissions#enquire", body: "Share your details in two minutes." },
            { label: "FAQs", href: "/faqs", body: "Answers to common questions." },
            { label: "Contact Us", href: "/contact", body: "Speak to the admissions office." },
          ]}
        />
      </Section>
    </>
  );
}
