import type { StaticImageData } from "next/image";

import artHands from "@/assets/images/art-hands.jpg";
import athletics from "@/assets/images/athletics.jpg";
import basketball from "@/assets/images/basketball.jpg";
import campusDining from "@/assets/images/campus-dining.jpg";
import campusExterior from "@/assets/images/campus-exterior.jpg";
import classroom from "@/assets/images/classroom.jpg";
import classroomStudy from "@/assets/images/classroom-study.jpg";
import computerLab from "@/assets/images/computer-lab.jpg";
import creativeCeramics from "@/assets/images/creative-ceramics.jpg";
import creativeRoom from "@/assets/images/creative-room.jpg";
import dance from "@/assets/images/dance.jpg";
import danceTroupe from "@/assets/images/dance-troupe.jpg";
import danceYoung from "@/assets/images/dance-young.jpg";
import diwali from "@/assets/images/diwali.jpg";
import diwaliKids from "@/assets/images/diwali-kids.jpg";
import diyaGirl from "@/assets/images/diya-girl.jpg";
import diyasRow from "@/assets/images/diyas-row.jpg";
import exhibition from "@/assets/images/exhibition.jpg";
import friendship from "@/assets/images/friendship.jpg";
import heroGroup from "@/assets/images/hero-group.jpg";
import heroMain from "@/assets/images/hero-main.jpg";
import heroMoon from "@/assets/images/hero-moon.jpg";
import heroStudents from "@/assets/images/hero-students.jpg";
import holi from "@/assets/images/holi.jpg";
import innovation from "@/assets/images/innovation.jpg";
import library from "@/assets/images/library.jpg";
import libraryReading from "@/assets/images/library-reading.jpg";
import montessoriPractical from "@/assets/images/montessori-practical.jpg";
import music from "@/assets/images/music.jpg";
import musicEnsemble from "@/assets/images/music-ensemble.jpg";
import painting from "@/assets/images/painting.jpg";
import primaryWriting from "@/assets/images/primary-writing.jpg";
import publicSpeaking from "@/assets/images/public-speaking.jpg";
import robotics from "@/assets/images/robotics.jpg";
import roboticsJunior from "@/assets/images/robotics-junior.jpg";
import safetyWalk from "@/assets/images/safety-walk.jpg";
import scienceKids from "@/assets/images/science-kids.jpg";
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
import yoga from "@/assets/images/yoga.jpg";

export type Media = {
  src: StaticImageData | string;
  alt: string;
  /** CSS object-position focal point, e.g. "40% 30%". */
  focus?: string;
};

/**
 * Central photography map — the single place every page and component reads
 * images from. Conceptual photography from Unsplash (Unsplash License) and
 * Pexels (Pexels License); see CREDITS.md for sources. Replace with the
 * school's own photography as it becomes available — only this file and the
 * files in src/assets/images need to change.
 *
 * Art direction: bright, natural light and candid moments throughout. Early
 * years lean warm and soft (Montessori wood, pastel, sunlight); senior years
 * lean cooler and more technical (labs, robotics, libraries). `focus` sets the
 * object-position focal point so faces survive every crop — arches (4:5),
 * circles, bento tiles and 16:9 cards.
 */
export const media = {
  /* ── Homepage hero (supplied by the school) ── */
  heroMain: { src: heroMain, alt: "A smiling young student in a navy and white uniform, ready for school with her pink backpack", focus: "50% 4%" },
  /* Pre-cropped square around the face, so the blazer crest and signage stay out of frame. */
  heroMoon: { src: heroMoon, alt: "A smiling boy in a navy school blazer and striped tie", focus: "50% 40%" },

  /* ── Community ── */
  heroStudents: { src: heroStudents, alt: "A smiling schoolgirl with long braids and a backpack, standing confidently in soft morning light", focus: "60% 22%" },
  heroGroup: { src: heroGroup, alt: "Three smiling schoolboys in navy uniforms with their arms around each other", focus: "48% 30%" },
  friendship: { src: friendship, alt: "Two schoolgirls laughing together as they work on a floor activity", focus: "50% 28%" },
  uniformGirl: { src: uniformGirl, alt: "Two smiling schoolgirls in navy uniforms standing side by side on campus", focus: "50% 30%" },
  publicSpeaking: { src: publicSpeaking, alt: "A young student speaking confidently into a microphone at a school event", focus: "45% 30%" },

  /* ── Learning stages ── */
  stageToddler: { src: stageToddler, alt: "A toddler exploring a stacking cup in a sunlit, wood-floored playroom", focus: "62% 55%" },
  stagePreprimary: { src: stagePreprimary, alt: "A smiling boy building the Montessori pink tower in a warm wooden classroom", focus: "45% 45%" },
  montessoriPractical: { src: montessoriPractical, alt: "A young girl carefully pouring water during a Montessori practical-life activity", focus: "52% 45%" },
  creativeRoom: { src: creativeRoom, alt: "An educator exploring materials with young children in a bright, plant-filled early-years room", focus: "45% 50%" },
  stagePrimary: { src: stagePrimary, alt: "Smiling primary children gathered around their easels in a light-filled art studio", focus: "58% 40%" },
  primaryWriting: { src: primaryWriting, alt: "Three girls reading and annotating their books together at a classroom table", focus: "50% 45%" },
  stageMiddle: { src: stageMiddle, alt: "Middle-school students building and testing robots together", focus: "50% 40%" },
  stageSecondary: { src: stageSecondary, alt: "A student in safety glasses assembling a competition robot with her team", focus: "45% 35%" },
  stageHigher: { src: stageHigher, alt: "Senior students collaborating over a laptop in a book-lined study room", focus: "60% 40%" },
  seniorStudy: { src: seniorStudy, alt: "Two senior students sharing notes among the library shelves", focus: "55% 38%" },

  /* ── Campus & facilities ── */
  campusExterior: { src: campusExterior, alt: "Children walking with their teacher across a bright, modern school courtyard", focus: "50% 55%" },
  campusDining: { src: campusDining, alt: "A light-filled dining space opening onto green, landscaped steps", focus: "62% 50%" },
  classroom: { src: classroom, alt: "Students raising their hands in a bright, modern classroom with wooden desks", focus: "58% 50%" },
  classroomStudy: { src: classroomStudy, alt: "A boy absorbed in reading a book at his desk", focus: "40% 40%" },
  scienceLab: { src: scienceLab, alt: "A student looking through a microscope in a science laboratory", focus: "45% 40%" },
  scienceKids: { src: scienceKids, alt: "Young scientists in safety glasses carrying out an experiment in a bright lab", focus: "40% 45%" },
  library: { src: library, alt: "A light-filled library with tall windows, bookshelves and reading tables", focus: "50% 55%" },
  libraryReading: { src: libraryReading, alt: "A girl reading on the steps between library bookshelves", focus: "45% 45%" },
  computerLab: { src: computerLab, alt: "Students coding at a row of computers beside tall windows", focus: "70% 55%" },
  transport: { src: transport, alt: "Students in uniform boarding the school bus in warm sunrise light", focus: "64% 60%" },
  safetyWalk: { src: safetyWalk, alt: "Young children with backpacks walking together, seen from behind", focus: "50% 55%" },

  /* ── Sport ── */
  sportsFootball: { src: sportsFootball, alt: "Children playing football on a sunlit field", focus: "50% 55%" },
  sportsMatch: { src: sportsMatch, alt: "Young footballers competing for the ball in front of a goal", focus: "50% 55%" },
  basketball: { src: basketball, alt: "A basketball team reaching in together to lift the ball", focus: "50% 30%" },
  athletics: { src: athletics, alt: "Runners sprinting along a track, blurred with speed", focus: "50% 64%" },
  yoga: { src: yoga, alt: "Students in school uniform practising yoga poses on a playground mat", focus: "48% 60%" },

  /* ── Arts & culture ── */
  music: { src: music, alt: "A young pianist practising at a grand piano beside tall windows", focus: "40% 55%" },
  musicEnsemble: { src: musicEnsemble, alt: "Young musicians playing violin and cello together", focus: "50% 40%" },
  dance: { src: dance, alt: "A young Bharatanatyam dancer in traditional costume mid-performance", focus: "45% 35%" },
  danceYoung: { src: danceYoung, alt: "A young girl in classical Indian dance costume striking a pose outdoors", focus: "50% 50%" },
  danceTroupe: { src: danceTroupe, alt: "Five classical dancers in vibrant traditional costumes posing outdoors", focus: "50% 45%" },
  artHands: { src: artHands, alt: "A child's paint-covered hands creating artwork", focus: "50% 50%" },
  painting: { src: painting, alt: "A young boy painting at an easel, palette in hand", focus: "60% 40%" },
  creativeCeramics: { src: creativeCeramics, alt: "Children painting ceramic figures in an art class", focus: "50% 45%" },
  exhibition: { src: exhibition, alt: "Two proud girls holding up their paintings in the art studio", focus: "45% 50%" },
  diwali: { src: diwali, alt: "Lit clay diyas on a decorated tray with flower petals for Diwali", focus: "50% 50%" },
  diwaliKids: { src: diwaliKids, alt: "A beaming boy holding lit diyas during the festival of lights", focus: "50% 35%" },
  diyaGirl: { src: diyaGirl, alt: "A smiling girl holding a glowing diya in her palm", focus: "70% 45%" },
  diyasRow: { src: diyasRow, alt: "A row of glowing diyas in the dark", focus: "50% 50%" },
  holi: { src: holi, alt: "Children laughing as they share bright pink colour during Holi", focus: "55% 40%" },

  /* ── Technology ── */
  robotics: { src: robotics, alt: "Senior students in safety glasses engineering a competition robot", focus: "50% 40%" },
  roboticsJunior: { src: roboticsJunior, alt: "Students wiring and programming a small robot car", focus: "50% 45%" },
  innovation: { src: innovation, alt: "A child programming small educational robots with a tablet", focus: "55% 45%" },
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
