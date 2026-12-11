import type { Metadata } from "next";

import { ProgrammePage } from "@/components/sections/shared/programme-page";
import { techProgramme } from "@/content/school";

export const metadata: Metadata = {
  title: "Technology & Innovation",
  description: "Coding, robotics, design thinking and AI literacy at Navira International School.",
  alternates: { canonical: "/beyond-academics/technology-innovation" },
};

export default function TechnologyPage() {
  return (
    <ProgrammePage
      config={{
        id: "tech",
        eyebrow: "Technology & Innovation",
        title: ["Build what's next.", "Responsibly."],
        lede: "Students learn to use technology as creators, not just consumers — and to think carefully about its impact on people and the planet.",
        crumbs: [{ label: "Beyond Academics", href: "/beyond-academics" }, { label: "Technology & Innovation" }],
        hero: "robotics",
        heroSecondary: "innovation",
        story: {
          eyebrow: "Future-ready learning",
          title: "From curiosity to prototype.",
          image: "roboticsJunior",
          paragraphs: [
            "Computational thinking begins in the early years with games and patterns, grows into block-based coding and robotics, and matures into real programming and design projects in the senior years.",
            "Innovation challenges, science fairs and maker projects teach students to identify real problems, design solutions, test them and improve them.",
          ],
        },
        programmeTitle: "Skills for a changing world.",
        programme: techProgramme,
        gallery: ["computerLab", "stageSecondary", "scienceKids"],
        related: [
          { label: "Middle School", href: "/academics/middle-school", body: "Where coding and design deepen.", image: "stageMiddle" },
          { label: "Campus & Facilities", href: "/campus", body: "Labs and makerspaces.", image: "campusExterior" },
          { label: "Arts & Culture", href: "/beyond-academics/arts-culture", body: "Where design meets creativity.", image: "creativeCeramics" },
        ],
      }}
    />
  );
}
