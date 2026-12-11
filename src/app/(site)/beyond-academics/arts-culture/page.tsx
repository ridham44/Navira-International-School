import type { Metadata } from "next";

import { ProgrammePage } from "@/components/sections/shared/programme-page";
import { artsProgramme } from "@/content/school";

export const metadata: Metadata = {
  title: "Arts & Culture",
  description: "Visual arts, music, dance, theatre and Indian heritage at Navira International School.",
  alternates: { canonical: "/beyond-academics/arts-culture" },
};

export default function ArtsCulturePage() {
  return (
    <ProgrammePage
      config={{
        id: "arts",
        eyebrow: "Arts & Culture",
        title: ["Express. Create.", "Belong."],
        lede: "The arts give children a voice, and heritage gives them roots. Together they shape confident, expressive young people.",
        crumbs: [{ label: "Beyond Academics", href: "/beyond-academics" }, { label: "Arts & Culture" }],
        hero: "dance",
        heroSecondary: "artHands",
        story: {
          eyebrow: "Creativity & heritage",
          title: "Rooted in India's living traditions.",
          image: "danceTroupe",
          paragraphs: [
            "From Bharatanatyam and folk dance to Hindustani and Western music, from rangoli to clay and canvas, students experience the richness of Indian and world art forms.",
            "Daily creative time, performances and exhibitions give every child the chance to make something, share it and take pride in it.",
          ],
        },
        programmeTitle: "Many ways to create.",
        programme: artsProgramme,
        gallery: ["musicEnsemble", "exhibition", "creativeCeramics"],
        related: [
          { label: "Sports & Activities", href: "/beyond-academics/sports", body: "Teamwork, fitness and fair play.", image: "sportsFootball" },
          { label: "Events & Celebrations", href: "/life/events", body: "Festivals through the year.", image: "diwaliKids" },
          { label: "Gallery", href: "/life/gallery", body: "Moments from school life.", image: "painting" },
        ],
      }}
    />
  );
}
