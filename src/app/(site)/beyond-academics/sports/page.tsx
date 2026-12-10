import type { Metadata } from "next";

import { ProgrammePage } from "@/components/sections/shared/programme-page";
import { sportsProgramme } from "@/content/school";

export const metadata: Metadata = {
  title: "Sports & Activities",
  description: "Football, cricket, athletics, yoga, chess and traditional Indian games at Navira International School.",
  alternates: { canonical: "/beyond-academics/sports" },
};

export default function SportsPage() {
  return (
    <ProgrammePage
      config={{
        id: "sports",
        eyebrow: "Sports & Activities",
        title: ["Play hard.", "Play fair."],
        lede: "Sport teaches what classrooms cannot always reach — resilience, teamwork, discipline and the joy of moving well.",
        crumbs: [{ label: "Beyond Academics", href: "/beyond-academics" }, { label: "Sports & Activities" }],
        hero: "sportsMatch",
        heroSecondary: "sportsFootball",
        story: {
          eyebrow: "Why sport matters",
          title: "Every child plays. Every child belongs.",
          image: "sportsFootball",
          paragraphs: [
            "Physical education at Navira is for every child, not only the most athletic. Regular, structured activity builds fitness and coordination, and it gives children a healthy outlet for energy and stress.",
            "Through house competitions, inter-school fixtures and an annual sports meet, students learn to win with grace, lose with dignity and support one another.",
          ],
        },
        programmeTitle: "Sports for every interest.",
        programme: sportsProgramme,
        gallery: ["sportsMatch", "sportsFootball", "safetyWalk"],
        related: [
          { label: "Arts & Culture", href: "/beyond-academics/arts-culture", body: "Music, dance, art and heritage.", image: "dance" },
          { label: "Technology & Innovation", href: "/beyond-academics/technology-innovation", body: "Coding, robotics and design.", image: "robotics" },
          { label: "Events & Celebrations", href: "/life/events", body: "The annual sports meet and more.", image: "holi" },
        ],
      }}
    />
  );
}
