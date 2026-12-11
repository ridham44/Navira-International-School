import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Sparkle } from "@/components/brand/orbit-rings";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { LinkCards, Section } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import type { MediaKey } from "@/lib/media";

export const metadata: Metadata = {
  title: "Beyond Academics",
  description: "Sports, arts, culture, technology and student clubs at Navira International School.",
  alternates: { canonical: "/beyond-academics" },
};

const areas: { title: string; href: string; body: string; image: MediaKey; tags: string[] }[] = [
  {
    title: "Sports & Activities",
    href: "/beyond-academics/sports",
    body: "Team sports, athletics, yoga and traditional Indian games that build fitness, resilience and fair play.",
    image: "sportsMatch",
    tags: ["Football", "Cricket", "Athletics", "Yoga", "Chess"],
  },
  {
    title: "Arts & Culture",
    href: "/beyond-academics/arts-culture",
    body: "Visual arts, Indian and Western music, classical and contemporary dance, theatre and heritage.",
    image: "dance",
    tags: ["Music", "Dance", "Art", "Theatre", "Heritage"],
  },
  {
    title: "Technology & Innovation",
    href: "/beyond-academics/technology-innovation",
    body: "Coding, robotics, design thinking and AI literacy — learning to create with technology, responsibly.",
    image: "robotics",
    tags: ["Coding", "Robotics", "Design", "AI literacy"],
  },
];

const clubs = [
  "Debate & Model UN",
  "Science Club",
  "Coding Club",
  "Eco & Sustainability",
  "Literary & Book Club",
  "Photography & Media",
  "Heritage & Culture",
  "Community Service",
  "Astronomy Club",
  "Quiz Club",
];

export default function BeyondAcademicsPage() {
  return (
    <>
      <PageHero
        id="beyond-hub-title"
        eyebrow="Beyond Academics"
        title={["Find your spark.", "Then chase it."]}
        goldLine={1}
        lede="Confidence, teamwork and identity grow on the field, on the stage and in the makerspace as much as in the classroom."
        crumbs={[{ label: "Beyond Academics" }]}
        image="danceYoung"
        secondaryImage="basketball"
      />

      <Section labelledBy="beyond-areas">
        <SectionIntro id="beyond-areas" eyebrow="Three worlds to explore" title="Programmes beyond the timetable." />
        <ul className="mt-16 grid gap-6 lg:grid-cols-3">
          {areas.map((a, i) => (
            <li key={a.href}>
              <Reveal delay={i * 0.08} className="h-full">
                <Link href={a.href} className="group flex h-full flex-col">
                  <MediaFrame image={a.image} sizes="(min-width: 1024px) 30vw, 100vw" className="aspect-[4/5] rounded-[2rem]" overlay="bottom">
                    <span className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-ivory text-midnight transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="size-5" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <h2 className="text-[1.75rem] leading-tight font-semibold text-ivory">{a.title}</h2>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {a.tags.map((t) => (
                          <li key={t} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs text-ivory backdrop-blur-sm">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </MediaFrame>
                  <p className="mt-5 leading-relaxed text-haze">{a.body}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="midnight" labelledBy="beyond-clubs">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro
              id="beyond-clubs"
              tone="light"
              eyebrow="Student clubs"
              title="Find your people."
              lede="Student-led clubs let learners pursue passions, practise leadership and build friendships across grades. The list below is indicative."
            />
          </div>
          <RevealGroup as="ul" className="flex flex-wrap content-start gap-3 lg:col-span-7" stagger={0.04}>
            {clubs.map((c, i) => (
              <RevealItem
                as="li"
                key={c}
                className="flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 font-display text-ivory transition-colors hover:border-gold/50"
              >
                <Sparkle className={i % 3 === 0 ? "size-3 text-gold" : i % 3 === 1 ? "size-3 text-cyan" : "size-3 text-[#8fbcf5]"} />
                {c}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section tone="ivory">
        <LinkCards
          links={[
            { label: "Life at Navira", href: "/life", body: "Celebrations, events and everyday moments.", image: "holi" },
            { label: "Campus & Facilities", href: "/campus", body: "Fields, studios and makerspaces.", image: "campusExterior" },
            { label: "Admissions", href: "/admissions", body: "Begin your child's journey.", image: "uniformGirl" },
          ]}
        />
      </Section>
    </>
  );
}
