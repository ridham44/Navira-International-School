import type { Metadata } from "next";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { LinkCards, PendingNote, Section, SplitStory } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { eventsCalendar } from "@/content/school";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Events & Celebrations",
  description: "Festivals, national days, fairs and milestones through the year at Navira International School.",
  alternates: { canonical: "/life/events" },
};

const typeStyle: Record<string, string> = {
  Academic: "bg-royal/10 text-royal",
  National: "bg-gold/15 text-gold-deep",
  Cultural: "bg-cyan/12 text-[#0b7a91]",
  Sports: "bg-midnight/8 text-midnight",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        id="events-title"
        eyebrow="Events & Celebrations"
        title={["A year full of", "reasons to gather."]}
        goldLine={1}
        lede="Festivals, national days, fairs and showcases bring the Navira community together — and turn shared moments into lasting memories."
        crumbs={[{ label: "Life at Navira", href: "/life" }, { label: "Events & Celebrations" }]}
        image="diwali"
        secondaryImage="holi"
      />

      <Section labelledBy="events-calendar">
        <SectionIntro
          id="events-calendar"
          eyebrow="The year at a glance"
          title="An indicative annual calendar."
          lede="Dates will be confirmed in the official school calendar each year."
        />
        <RevealGroup as="ol" className="mt-14 border-t border-midnight/10">
          {eventsCalendar.map((e) => (
            <RevealItem
              as="li"
              key={e.title}
              className="group grid grid-cols-[4.5rem_1fr] items-center gap-6 border-b border-midnight/10 py-7 transition-colors hover:bg-ivory/70 sm:grid-cols-[7rem_1fr_auto] sm:px-4"
            >
              <span className="font-display text-3xl font-semibold tracking-tight text-midnight/25 transition-colors group-hover:text-gold sm:text-4xl">
                {e.month}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-midnight">{e.title}</h3>
                <p className="mt-1 text-haze">{e.body}</p>
              </div>
              <span
                className={cn(
                  "col-start-2 w-fit rounded-full px-3 py-1 text-xs font-medium sm:col-start-3",
                  typeStyle[e.type],
                )}
              >
                {e.type}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10">
          <PendingNote>This calendar is illustrative of the kind of events planned; it is not a confirmed schedule.</PendingNote>
        </Reveal>
      </Section>

      <Section tone="ivory" labelledBy="events-festivals">
        <SplitStory id="events-festivals" eyebrow="Celebrating together" title="Festivals as living classrooms." image="danceTroupe" reverse>
          <p>
            India&apos;s festivals are full of stories, art, music and values. We celebrate them with joy — and with
            meaning, exploring the history and ideas behind each one.
          </p>
          <p>
            Navira welcomes families of every faith and background. Our celebrations reflect that diversity, and teach
            children to appreciate traditions beyond their own.
          </p>
        </SplitStory>
      </Section>

      <Section>
        <LinkCards
          links={[
            { label: "Gallery", href: "/life/gallery", body: "Moments from school life.", image: "friendship" },
            { label: "Arts & Culture", href: "/beyond-academics/arts-culture", body: "Music, dance and heritage.", image: "dance" },
            { label: "News & Updates", href: "/news", body: "Announcements and stories.", image: "diyasRow" },
          ]}
        />
      </Section>
    </>
  );
}
