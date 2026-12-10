import type { StaticImageData } from "next/image";

import artHands from "@/assets/images/art-hands.jpg";
import classroomStudy from "@/assets/images/classroom-study.jpg";
import classroom from "@/assets/images/classroom.jpg";
import computerLab from "@/assets/images/computer-lab.jpg";
import creativeCeramics from "@/assets/images/creative-ceramics.jpg";
import creativeRoom from "@/assets/images/creative-room.jpg";
import danceTroupe from "@/assets/images/dance-troupe.jpg";
import dance from "@/assets/images/dance.jpg";
import diwali from "@/assets/images/diwali.jpg";
import diyasRow from "@/assets/images/diyas-row.jpg";
import heroGroup from "@/assets/images/hero-group.jpg";
import heroStudents from "@/assets/images/hero-students.jpg";
import holi from "@/assets/images/holi.jpg";
import innovation from "@/assets/images/innovation.jpg";
import libraryReading from "@/assets/images/library-reading.jpg";
import library from "@/assets/images/library.jpg";
import music from "@/assets/images/music.jpg";
import primaryWriting from "@/assets/images/primary-writing.jpg";
import robotics from "@/assets/images/robotics.jpg";
import safetyWalk from "@/assets/images/safety-walk.jpg";
import scienceLab from "@/assets/images/science-lab.jpg";
import seniorStudy from "@/assets/images/senior-study.jpg";
import sportsFootball from "@/assets/images/sports-football.jpg";
import sportsMatch from "@/assets/images/sports-match.jpg";
import stageHigher from "@/assets/images/stage-higher.jpg";
import stageMiddle from "@/assets/images/stage-middle.jpg";
import stagePreprimary from "@/assets/images/stage-preprimary.jpg";
import stagePrimary from "@/assets/images/stage-primary.jpg";
import stageSecondary from "@/assets/images/stage-secondary.jpg";
import stageToddler from "@/assets/images/stage-toddler.jpg";
import transport from "@/assets/images/transport.jpg";
import uniformGirl from "@/assets/images/uniform-girl.jpg";

export type Media = {
  src: StaticImageData | string;
  alt: string;
  /** CSS object-position focal point, e.g. "40% 30%". */
  focus?: string;
};

/**
 * Conceptual photography sourced from Unsplash (Unsplash License).
 * Replace with the school's own photography as it becomes available —
 * only this file needs to change. See CREDITS.md for sources.
 */
export const media = {
  heroStudents: { src: heroStudents, alt: "Two students in school uniform writing in their notebooks at a classroom desk", focus: "38% 45%" },
  heroGroup: { src: heroGroup, alt: "A group of smiling schoolboys in uniform posing together outdoors", focus: "50% 40%" },
  stageToddler: { src: stageToddler, alt: "Toddlers playing with wooden alphabet blocks on a soft rug", focus: "45% 50%" },
  stagePreprimary: { src: stagePreprimary, alt: "A young child cutting and colouring paper shapes at a craft table", focus: "60% 60%" },
  stagePrimary: { src: stagePrimary, alt: "Two primary school boys reading a book together at their desk", focus: "55% 40%" },
  stageMiddle: { src: stageMiddle, alt: "Curious children gathered around a 3D printer in a makerspace", focus: "40% 40%" },
  stageSecondary: { src: stageSecondary, alt: "A teacher guiding students working at computers", focus: "60% 40%" },
  stageHigher: { src: stageHigher, alt: "Senior students collaborating around a laptop", focus: "50% 40%" },
  classroom: { src: classroom, alt: "Students in blue uniforms seated attentively in a bright classroom", focus: "50% 50%" },
  classroomStudy: { src: classroomStudy, alt: "Two students in school uniform studying side by side", focus: "60% 40%" },
  scienceLab: { src: scienceLab, alt: "A student looking through a microscope in a science laboratory", focus: "45% 40%" },
  library: { src: library, alt: "A light-filled library with tall windows, bookshelves and reading tables", focus: "50% 55%" },
  libraryReading: { src: libraryReading, alt: "A busy reading room lined with bookshelves", focus: "50% 50%" },
  computerLab: { src: computerLab, alt: "Students working at computers in a bright computer laboratory", focus: "50% 50%" },
  sportsFootball: { src: sportsFootball, alt: "Children playing football on a sunlit field", focus: "50% 55%" },
  sportsMatch: { src: sportsMatch, alt: "Young footballers competing for the ball in front of a goal", focus: "50% 55%" },
  creativeCeramics: { src: creativeCeramics, alt: "Children painting ceramic figures in an art class", focus: "50% 45%" },
  creativeRoom: { src: creativeRoom, alt: "A colourful early-years classroom with displays on the walls", focus: "40% 50%" },
  transport: { src: transport, alt: "A school bus travelling along an open road", focus: "40% 60%" },
  safetyWalk: { src: safetyWalk, alt: "Young children with backpacks walking together, seen from behind", focus: "50% 55%" },
  music: { src: music, alt: "A teacher and child playing the piano together", focus: "50% 50%" },
  dance: { src: dance, alt: "A young Bharatanatyam dancer in traditional costume mid-performance", focus: "45% 35%" },
  danceTroupe: { src: danceTroupe, alt: "Five classical dancers in vibrant traditional costumes posing outdoors", focus: "50% 45%" },
  artHands: { src: artHands, alt: "A child's paint-covered hands creating artwork", focus: "50% 50%" },
  robotics: { src: robotics, alt: "Children gathered around a humanoid robot, exploring how it works", focus: "50% 35%" },
  innovation: { src: innovation, alt: "A child programming small educational robots with a tablet", focus: "55% 45%" },
  diwali: { src: diwali, alt: "Lit clay diyas on a decorated tray with flower petals for Diwali", focus: "50% 50%" },
  diyasRow: { src: diyasRow, alt: "A row of glowing diyas in the dark", focus: "50% 50%" },
  holi: { src: holi, alt: "A crowd celebrating Holi with vibrant coloured powder", focus: "50% 40%" },
  uniformGirl: { src: uniformGirl, alt: "A schoolgirl in uniform standing confidently with classmates", focus: "35% 35%" },
  primaryWriting: { src: primaryWriting, alt: "A boy concentrating as he writes during a classroom activity", focus: "60% 40%" },
  seniorStudy: { src: seniorStudy, alt: "Senior students in discussion in a lecture-style classroom", focus: "50% 50%" },
} satisfies Record<string, Media>;

export type MediaKey = keyof typeof media;

/**
 * Cloudinary delivery helper. When NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is set,
 * assets uploaded under the `navira/` folder can be delivered with automatic
 * format and quality, e.g. cloudinary("gallery/annual-day-01", { width: 1600 }).
 */
export function cloudinary(publicId: string, opts: { width?: number; crop?: "fill" | "limit" } = {}) {
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloud) return null;
  const parts = ["f_auto", "q_auto", opts.width ? `w_${opts.width}` : null, opts.crop ? `c_${opts.crop}` : null]
    .filter(Boolean)
    .join(",");
  return `https://res.cloudinary.com/${cloud}/image/upload/${parts}/navira/${publicId}`;
}
