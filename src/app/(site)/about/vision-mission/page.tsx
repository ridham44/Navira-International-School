import type { Metadata } from "next";

import { OrbitRings, Sparkle } from "@/components/brand/orbit-rings";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { FeatureGrid, LinkCards, Section } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { Eyebrow, SectionIntro } from "@/components/ui/section-intro";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description: "The vision, mission and values that guide Navira International School.",
  alternates: { canonical: "/about/vision-mission" },
};

const mission = [
  "Provide rigorous, concept-first education that builds deep and lasting understanding.",
  "Nurture curiosity, creativity and the confidence to explore the unknown.",
  "Root every child in Indian culture, languages and values, with respect for all cultures.",
  "Develop the digital, communication and collaboration skills the future demands.",
  "Care for every child's wellbeing, safety and sense of belonging.",
  "Work in genuine partnership with families at every stage.",
];

const values = [
  { title: "Vinaya · Humility", body: "Knowledge that makes us kinder, more open and more willing to learn from others." },
  { title: "Jigyasa · Curiosity", body: "The courage to ask questions and the patience to explore them." },
  { title: "Satya · Integrity", body: "Honesty in our work, our words and our relationships." },
  { title: "Karuna · Compassion", body: "Empathy and care for one another and for the world around us." },
  { title: "Utkarsh · Excellence", body: "Doing our best work, and always looking to grow." },
  { title: "Seva · Service", body: "Using what we learn to contribute to our community." },
];

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        id="vm-title"
        eyebrow="Vision & Mission"
        title={["The purpose", "that guides us."]}
        goldLine={1}
        lede="Why Navira exists, what we promise every child, and the values we hold ourselves to."
        crumbs={[{ label: "About Navira", href: "/about" }, { label: "Vision & Mission" }]}
      />

      {/* Vision statement */}
      <section aria-labelledby="vm-vision" className="starfield relative isolate overflow-hidden bg-midnight py-28 text-ivory md:py-40">
        <OrbitRings tone="light" className="absolute top-1/2 right-[-18rem] -z-10 size-[50rem] -translate-y-1/2" />
        <div className="container-x max-w-5xl">
          <Reveal y={10}>
            <Eyebrow tone="light">Our vision</Eyebrow>
          </Reveal>
          <SplitHeading
            id="vm-vision"
            lines={[
              "To nurture grounded, curious and",
              "compassionate learners who explore",
              { text: "without limits — and lead with values.", wordClassName: "text-gold-gradient" },
            ]}
            className="mt-8 text-[clamp(2rem,1.2rem+3vw,4.25rem)] leading-[1.08] font-semibold tracking-[-0.03em]"
          />
        </div>
      </section>

      <Section labelledBy="vm-mission">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id="vm-mission" eyebrow="Our mission" title="What we promise every child." />
          </div>
          <RevealGroup as="ol" className="lg:col-span-7">
            {mission.map((m, i) => (
              <RevealItem
                as="li"
                key={m}
                className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-midnight/10 py-6 last:border-b"
              >
                <span className="font-display text-sm font-semibold text-gold-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <p className="font-display text-[1.2rem] leading-snug text-midnight">{m}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="vm-values">
        <SectionIntro
          id="vm-values"
          eyebrow="Our values"
          title="Six values, named in Sanskrit."
          lede="Each value carries a word from the language of our motto — a daily reminder of the wisdom we draw from."
        />
        <FeatureGrid items={values} className="mt-14" />
      </Section>

      <section aria-label="Motto" className="bg-white py-24 text-center">
        <Reveal className="container-x">
          <Sparkle className="mx-auto size-5 text-gold" />
          <p lang="sa" className="mt-6 font-sanskrit text-[clamp(2.2rem,5vw,4rem)] text-midnight">
            {site.motto.devanagari}
          </p>
          <p className="mt-3 text-haze">
            <span className="italic">{site.motto.transliteration}</span> — {site.motto.meaning}
          </p>
        </Reveal>
      </section>

      <Section tone="ivory">
        <LinkCards
          links={[
            { label: "About Us", href: "/about", body: "Who we are and the story in our emblem." },
            { label: "Leadership", href: "/about/leadership", body: "How Navira is led and governed." },
            { label: "Our philosophy in action", href: "/academics", body: "See how it shapes each learning stage." },
          ]}
        />
      </Section>
    </>
  );
}
