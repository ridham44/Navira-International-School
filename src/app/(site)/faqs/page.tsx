import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/sections/shared/blocks";
import { FaqList } from "@/components/sections/shared/faq-list";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { faqs } from "@/content/school";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about admissions, academics, campus and student life at Navira International School.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  const groups = Array.from(new Set(faqs.map((f) => f.group)));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        id="faqs-title"
        eyebrow="FAQs"
        title={["Questions,", "answered."]}
        goldLine={1}
        lede="Everything families most often ask us. Can't find what you need? Our admissions team is happy to help."
        crumbs={[{ label: "FAQs" }]}
      >
        <CtaLink href="/contact" variant="outline">
          Ask us a question
        </CtaLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="FAQ topics" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col lg:gap-1">
              {groups.map((g) => (
                <li key={g}>
                  <a
                    href={`#faq-${g.toLowerCase().replace(/\s+/g, "-")}`}
                    className="block rounded-full border border-midnight/10 px-4 py-2 text-sm text-midnight transition-colors hover:bg-ivory lg:rounded-xl lg:border-0 lg:px-3 lg:font-display lg:text-base"
                  >
                    {g}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16 lg:col-span-9">
            {groups.map((g) => (
              <Reveal key={g}>
                <section id={`faq-${g.toLowerCase().replace(/\s+/g, "-")}`} aria-labelledby={`faq-h-${g.toLowerCase().replace(/\s+/g, "-")}`} className="scroll-mt-28">
                  <h2 id={`faq-h-${g.toLowerCase().replace(/\s+/g, "-")}`} className="eyebrow mb-4 text-gold-deep">
                    {g}
                  </h2>
                  <FaqList items={faqs.filter((f) => f.group === g)} />
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
