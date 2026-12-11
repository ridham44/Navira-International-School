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
  { image: "classroom", title: "Hands up", category: "Academics" },
  { image: "diwaliKids", title: "Festival of lights", category: "Celebrations" },
  { image: "heroStudents", title: "Ready to learn", category: "Community" },
  { image: "sportsMatch", title: "Match day", category: "Sports" },
  { image: "dance", title: "Bharatanatyam", category: "Arts" },
  { image: "stagePreprimary", title: "The pink tower", category: "Early Years" },
  { image: "robotics", title: "Competition build", category: "Innovation" },
  { image: "holi", title: "Colours of Holi", category: "Celebrations" },
  { image: "painting", title: "At the easel", category: "Arts" },
  { image: "friendship", title: "Friends", category: "Community" },
  { image: "scienceKids", title: "Little scientists", category: "Academics" },
  { image: "basketball", title: "Team spirit", category: "Sports" },
  { image: "danceTroupe", title: "Dance ensemble", category: "Arts" },
  { image: "stageToddler", title: "First discoveries", category: "Early Years" },
  { image: "libraryReading", title: "Lost in a book", category: "Academics" },
  { image: "musicEnsemble", title: "Strings", category: "Arts" },
  { image: "innovation", title: "Coding robots", category: "Innovation" },
  { image: "exhibition", title: "Proud artists", category: "Arts" },
  { image: "athletics", title: "On the track", category: "Sports" },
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
            { label: "News & Updates", href: "/news", body: "Stories and announcements.", image: "montessoriPractical" },
          ]}
        />
      </Section>
    </>
  );
}
