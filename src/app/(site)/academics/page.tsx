import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { FeatureGrid, LinkCards, PendingNote, Section } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import { site } from "@/config/site";
import { stages } from "@/content/academics";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Six connected learning stages at Navira International School — from Pre-Toddler & Toddler to Higher Secondary.",
  alternates: { canonical: "/academics" },
};

const approach = [
  { title: "Concept-first teaching", body: "Understanding comes before memorisation, so knowledge lasts and transfers to new problems." },
  { title: "Inquiry & projects", body: "Questions, investigations and real-world projects make learning active and meaningful." },
  { title: "Differentiated support", body: "Teaching adapts to each learner — with stretch for some and extra support for others." },
  { title: "Assessment for learning", body: "Regular, purposeful feedback that helps students know where they are and what to do next." },
  { title: "Languages & literacy", body: "Strong English alongside Hindi and additional Indian and foreign language options." },
  { title: "Wellbeing first", body: "Children learn best when they feel safe, valued and understood." },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        id="academics-title"
        eyebrow="Academics"
        title={["One journey.", "Six stages."]}
        goldLine={1}
        lede="From a toddler's first discoveries to a graduate's final examinations, every stage at Navira is part of one connected philosophy of learning."
        crumbs={[{ label: "Academics" }]}
        image="scienceKids"
        secondaryImage="stagePreprimary"
      >
        <CtaLink href="/admissions">Enquire for admission</CtaLink>
      </PageHero>

      <Section labelledBy="academics-stages">
        <SectionIntro
          id="academics-stages"
          eyebrow="The learning stages"
          title="Every age has its own way of learning."
          lede="Ages and grade bands shown are indicative and will follow the applicable board guidelines once affiliation is confirmed."
        />
        <ol className="mt-20 space-y-24 lg:space-y-32">
          {stages.map((s, i) => (
            <li key={s.slug}>
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className={cn("group lg:col-span-7", i % 2 && "lg:order-2 lg:col-start-6")}>
                  <Link href={`/academics/${s.slug}`} tabIndex={-1} aria-hidden>
                    <MediaFrame image={s.image} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[16/11] rounded-[2rem]">
                      <span className="absolute top-6 left-6 rounded-full bg-white/90 px-4 py-1.5 font-display text-sm font-semibold text-midnight backdrop-blur">
                        {s.index}
                      </span>
                    </MediaFrame>
                  </Link>
                </Reveal>
                <Reveal delay={0.1} className={cn("lg:col-span-5", i % 2 && "lg:order-1 lg:col-start-1")}>
                  <p className="eyebrow text-gold-deep">
                    {s.band} · {s.ages}
                  </p>
                  <h3 className="mt-4 text-[clamp(2rem,1.4rem+1.8vw,3rem)] leading-[1.05] font-semibold tracking-tight text-midnight">
                    {s.name}
                  </h3>
                  <p className="mt-5 text-[1.0625rem] leading-relaxed text-haze">{s.intro}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.focus.map((f) => (
                      <li key={f} className="rounded-full border border-midnight/10 bg-ivory px-3.5 py-1.5 text-sm text-midnight">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/academics/${s.slug}`}
                    className="group mt-8 inline-flex items-center gap-2 font-display font-medium text-royal"
                  >
                    <span className="link-underline">Explore {s.name}</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="ivory" labelledBy="academics-approach">
        <SectionIntro id="academics-approach" eyebrow="How we teach" title="Our approach to learning." />
        <FeatureGrid items={approach} className="mt-14" />
        <Reveal className="mt-10">
          <PendingNote>{site.facts.affiliationNote}</PendingNote>
        </Reveal>
      </Section>

      <Section>
        <LinkCards
          links={[
            { label: "Campus & Facilities", href: "/campus", body: "Where learning happens.", image: "campusDining" },
            { label: "Beyond Academics", href: "/beyond-academics", body: "Sport, arts, technology and culture.", image: "danceYoung" },
            { label: "Admission Process", href: "/admissions/process", body: "How to begin your child's journey.", image: "classroom" },
          ]}
        />
      </Section>
    </>
  );
}
