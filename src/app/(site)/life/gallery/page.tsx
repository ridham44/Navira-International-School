import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { LinkCards, PendingNote, Section } from "@/components/sections/shared/blocks";
import { GalleryGrid, type GalleryItem } from "@/components/sections/shared/gallery-grid";
import { PageHero } from "@/components/sections/shared/page-hero";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from classrooms, fields, stages and celebrations at Navira International School.",
  alternates: { canonical: "/life/gallery" },
};

const items: GalleryItem[] = [
  { image: "heroStudents", title: "Focused minds", category: "Academics" },
  { image: "diwali", title: "Festival of lights", category: "Celebrations" },
  { image: "sportsMatch", title: "Match day", category: "Sports" },
  { image: "dance", title: "Bharatanatyam", category: "Arts" },
  { image: "robotics", title: "Robotics lab", category: "Innovation" },
  { image: "classroom", title: "Morning class", category: "Academics" },
  { image: "holi", title: "Colours of Holi", category: "Celebrations" },
  { image: "artHands", title: "Hands in paint", category: "Arts" },
  { image: "heroGroup", title: "Friends", category: "Community" },
  { image: "scienceLab", title: "Under the microscope", category: "Academics" },
  { image: "sportsFootball", title: "Golden hour on the field", category: "Sports" },
  { image: "danceTroupe", title: "Dance ensemble", category: "Arts" },
  { image: "innovation", title: "Coding robots", category: "Innovation" },
  { image: "diyasRow", title: "A row of diyas", category: "Celebrations" },
  { image: "music", title: "First notes", category: "Arts" },
  { image: "stageToddler", title: "Building blocks", category: "Early Years" },
  { image: "uniformGirl", title: "Ready to learn", category: "Community" },
  { image: "creativeCeramics", title: "Clay studio", category: "Arts" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        id="gallery-title"
        eyebrow="Gallery"
        title={["Moments from", "school life."]}
        goldLine={1}
        lede="A glimpse of the classrooms, fields, stages and celebrations that make up a year at Navira."
        crumbs={[{ label: "Life at Navira", href: "/life" }, { label: "Gallery" }]}
      />
      <Section>
        <GalleryGrid items={items} />
        <Reveal className="mt-12">
          <PendingNote>Images shown are conceptual photography and will be replaced with the school&apos;s own photographs.</PendingNote>
        </Reveal>
      </Section>
      <Section tone="ivory">
        <LinkCards
          links={[
            { label: "Events & Celebrations", href: "/life/events", body: "The year at a glance.", image: "diwali" },
            { label: "News & Updates", href: "/news", body: "Stories and announcements.", image: "stagePreprimary" },
          ]}
        />
      </Section>
    </>
  );
}
