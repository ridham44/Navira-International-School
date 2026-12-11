import type { Metadata } from "next";
import Image from "next/image";

import emblemLight from "@/assets/brand/navira-emblem-light.png";
import { OrbitRings } from "@/components/brand/orbit-rings";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FeatureGrid, LinkCards, Section, SplitStory } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { SectionIntro } from "@/components/ui/section-intro";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Navira International School brings together Indian values, modern education and a spirit of exploration — from the early years to Grade 12.",
  alternates: { canonical: "/about" },
};

const symbols = [
  { title: "The stylised N", body: "Navira's initial, drawn with confident, classical strokes — the steady foundation every learner stands on." },
  { title: "The orbital ring", body: "Exploration and curiosity without limits. Learning is a journey that keeps expanding outward." },
  { title: "The lotus", body: "Wisdom, purity and growth. Like the lotus, children rise and bloom wherever they are planted." },
  { title: "The radiant light", body: "An Om-inspired radiance above the lotus — the spiritual and reflective heart of Indian learning traditions." },
  { title: "Navy & gold", body: "Midnight navy for depth, trust and focus; champagne gold for excellence, warmth and aspiration." },
];

const differentiators = [
  { title: "One continuous journey", body: "A single, coherent philosophy from the earliest years to Grade 12, so every stage builds on the last." },
  { title: "Indian roots, global outlook", body: "Pride in Indian languages, arts and values, alongside the skills and perspective to thrive anywhere." },
  { title: "Whole-child education", body: "Academic depth balanced with the arts, sport, wellbeing and character." },
  { title: "Curiosity-led learning", body: "Inquiry, projects and hands-on work that turn questions into understanding." },
  { title: "Future-ready skills", body: "Digital fluency, communication, collaboration and design thinking at every stage." },
  { title: "Safe and known", body: "A campus and culture where every child is seen, supported and cared for." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        id="about-title"
        eyebrow="About Navira"
        title={["A school with roots", "and wings."]}
        goldLine={1}
        lede="Navira International School is envisioned as a place where Indian values and modern education meet — where children are grounded in who they are, and free to explore who they could become."
        crumbs={[{ label: "About Navira" }]}
        image="campusExterior"
        secondaryImage="uniformGirl"
      >
        <div className="flex flex-wrap gap-3">
          <CtaLink href="/about/vision-mission">Vision & Mission</CtaLink>
          <CtaLink href="/admissions" variant="outline">
            Admissions
          </CtaLink>
        </div>
      </PageHero>

      <Section labelledBy="about-who">
        <SplitStory id="about-who" eyebrow="Who we are" title="Learn. Explore. Achieve." image="classroomStudy">
          <p>
            The name <strong className="font-semibold text-midnight">Navira</strong> carries a sense of the new and the
            bold — a fresh beginning, guided by timeless wisdom. That balance shapes everything we do.
          </p>
          <p>
            We believe children learn best when they feel safe, are genuinely curious and are challenged with care. Our
            classrooms are designed for questions as much as answers; our teachers are mentors as much as instructors.
          </p>
          <p>
            Rooted in Indian heritage and inspired by ancient Sanskrit wisdom, Navira prepares students for a future of
            technology, creativity and change — with the values to use what they learn well.
          </p>
        </SplitStory>
      </Section>

      {/* Identity */}
      <section aria-labelledby="about-emblem" className="starfield section-y relative isolate overflow-hidden bg-midnight text-ivory">
        <OrbitRings tone="light" className="absolute top-1/2 left-[-20rem] -z-10 size-[52rem] -translate-y-1/2" />
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto aspect-square max-w-md">
              <div className="absolute inset-[12%] rounded-full bg-royal/25 blur-3xl" />
              <Image
                src={emblemLight}
                alt="The Navira emblem: a stylised N encircled by an orbit, rising from a lotus beneath a radiant light"
                fill
                sizes="(min-width: 1024px) 36vw, 80vw"
                className="object-contain p-6"
              />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <SectionIntro
              id="about-emblem"
              tone="light"
              eyebrow="Our identity"
              title="The story in our emblem."
              lede="Every element of the Navira emblem carries meaning — cosmic exploration, Indian heritage and modern education, held in one mark."
            />
            <RevealGroup as="ul" className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {symbols.map((s) => (
                <RevealItem as="li" key={s.title} className="border-t border-white/12 pt-5">
                  <h3 className="font-display text-lg font-semibold text-gold-soft">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ivory/70">{s.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <Section tone="ivory" labelledBy="about-different">
        <SectionIntro
          id="about-different"
          eyebrow="What sets Navira apart"
          title="Thoughtful by design."
          lede="Six commitments that guide how the school is being shaped."
        />
        <FeatureGrid items={differentiators} className="mt-14" />
      </Section>

      {/* Motto */}
      <section aria-label="Our motto" className="relative overflow-hidden bg-white py-28 text-center md:py-36">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-gold-deep">Our motto</p>
            <p lang="sa" className="mt-8 font-sanskrit text-[clamp(2.6rem,7vw,6rem)] leading-tight text-midnight">
              {site.motto.devanagari}
            </p>
            <p className="mt-6 font-display text-xl text-haze italic">{site.motto.transliteration}</p>
            <p className="mx-auto mt-4 max-w-[46ch] text-lede text-haze">
              “{site.motto.meaning}” True learning makes us not only capable, but humble, kind and open to others.
            </p>
          </Reveal>
        </div>
      </section>

      <Section tone="ivory">
        <LinkCards
          links={[
            { label: "Vision & Mission", href: "/about/vision-mission", body: "The purpose and promises that guide us.", image: "libraryReading" },
            { label: "Leadership", href: "/about/leadership", body: "How Navira is led and governed.", image: "seniorStudy" },
            { label: "Academics", href: "/academics", body: "Six stages, one continuous journey.", image: "stagePrimary" },
          ]}
        />
      </Section>
    </>
  );
}
