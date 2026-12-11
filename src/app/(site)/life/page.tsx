import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { LinkCards, Section, SplitStory } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import { lifeMoments } from "@/content/school";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Life at Navira",
  description: "Student experiences, celebrations, events and everyday moments at Navira International School.",
  alternates: { canonical: "/life" },
};

const spans = [
  { col: "md:col-span-7", aspect: "aspect-[16/11]" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]" },
  { col: "md:col-span-4", aspect: "aspect-square" },
  { col: "md:col-span-4", aspect: "aspect-square" },
  { col: "md:col-span-4", aspect: "aspect-square" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]" },
  { col: "md:col-span-7", aspect: "aspect-[16/11]" },
];

export default function LifePage() {
  return (
    <>
      <PageHero
        id="life-hub-title"
        eyebrow="Life at Navira"
        title={["The moments that", "make a childhood."]}
        goldLine={1}
        lede="Friendships, firsts, festivals and hard-won goals — school life is the story children carry with them for the rest of their lives."
        crumbs={[{ label: "Life at Navira" }]}
        image="diwaliKids"
        secondaryImage="holi"
      />

      <Section labelledBy="life-experience">
        <SplitStory id="life-experience" eyebrow="The student experience" title="Known, challenged and cared for." image="heroGroup">
          <p>
            A great day at school is more than good lessons. It is a friend saving you a seat, a teacher who notices
            when something is wrong, a performance you were nervous about — and nailed.
          </p>
          <p>
            Houses, clubs, assemblies, mentoring and student leadership give every child a place to belong and a voice
            that is heard.
          </p>
        </SplitStory>
      </Section>

      <Section tone="ivory" labelledBy="life-moments">
        <SectionIntro id="life-moments" eyebrow="Moments" title="A glimpse of school life." />
        <ul className="mt-14 grid gap-5 md:grid-cols-12">
          {lifeMoments.slice(0, 7).map((m, i) => (
            <li key={m.title} className={spans[i].col}>
              <Reveal delay={(i % 3) * 0.06} className="group">
                <figure>
                  <MediaFrame image={m.image} sizes="(min-width: 768px) 50vw, 100vw" className={cn("rounded-[1.75rem]", spans[i].aspect)}>
                    <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-midnight">{m.category}</span>
                  </MediaFrame>
                  <figcaption className="mt-4">
                    <p className="font-display text-lg font-semibold text-midnight">{m.title}</p>
                    <p className="text-sm text-haze">{m.caption}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <LinkCards
          links={[
            { label: "Events & Celebrations", href: "/life/events", body: "The year at a glance.", image: "diwali" },
            { label: "Gallery", href: "/life/gallery", body: "Moments from classrooms, fields and stages.", image: "exhibition" },
            { label: "News & Updates", href: "/news", body: "Announcements, stories and achievements.", image: "libraryReading" },
          ]}
        />
      </Section>
    </>
  );
}
