import { UserRound } from "lucide-react";
import type { Metadata } from "next";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { LinkCards, PendingNote, Section, SplitStory } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { leadershipRoles } from "@/content/school";

export const metadata: Metadata = {
  title: "Leadership",
  description: "How Navira International School is led — our leadership philosophy and structure.",
  alternates: { canonical: "/about/leadership" },
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        id="leadership-title"
        eyebrow="Leadership"
        title={["Led with care,", "guided by purpose."]}
        goldLine={1}
        lede="Great schools are shaped by thoughtful leadership. Here is how leadership at Navira is structured, and the principles it follows."
        crumbs={[{ label: "About Navira", href: "/about" }, { label: "Leadership" }]}
        image="seniorStudy"
      />

      <Section labelledBy="leadership-philosophy">
        <SplitStory id="leadership-philosophy" eyebrow="Our approach" title="Leadership that serves learning." image="primaryWriting" reverse>
          <p>
            At Navira, leadership exists to make great teaching and learning possible. That means clear direction,
            high expectations, and an open door for students, teachers and families.
          </p>
          <p>
            Decisions are guided by our values and by what is best for children — informed by evidence, shaped by
            conversation and reviewed with honesty.
          </p>
        </SplitStory>
      </Section>

      <Section tone="ivory" labelledBy="leadership-team">
        <SectionIntro
          id="leadership-team"
          eyebrow="Leadership structure"
          title="The roles that shape Navira."
          lede="Profiles of our leadership team will be published here as appointments are confirmed."
        />
        <RevealGroup as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leadershipRoles.map((r) => (
            <RevealItem as="li" key={r.role} className="rounded-[1.5rem] border border-midnight/8 bg-white p-8">
              <div className="flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-full border border-dashed border-midnight/20 bg-ivory text-haze">
                  <UserRound className="size-6" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-midnight">{r.role}</h3>
                  <p className="text-sm text-gold-deep">Profile to be announced</p>
                </div>
              </div>
              <p className="mt-6 leading-relaxed text-haze">{r.focus}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10">
          <PendingNote>
            We do not publish names, photographs or credentials until each appointment is confirmed. A message from the
            Principal will also be shared here.
          </PendingNote>
        </Reveal>
      </Section>

      <Section>
        <LinkCards
          links={[
            { label: "Vision & Mission", href: "/about/vision-mission", body: "The purpose and values we lead by." },
            { label: "Contact", href: "/contact", body: "Reach the school office." },
          ]}
        />
      </Section>
    </>
  );
}
