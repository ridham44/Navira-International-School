import type { MediaKey } from "@/lib/media";

export type Stage = {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  /** Indicative only — confirm with the school before launch. */
  band: string;
  ages: string;
  image: MediaKey;
  secondaryImage: MediaKey;
  accent: "cyan" | "gold" | "royal";
  headline: string;
  intro: string;
  focus: string[];
  overview: string[];
  pillars: { title: string; body: string }[];
  approach: { title: string; body: string }[];
  transition: string;
};

export const stages: Stage[] = [
  {
    slug: "pre-toddler-toddler",
    index: "01",
    name: "Pre-Toddler & Toddler",
    shortName: "Toddler",
    band: "Early Years",
    ages: "Approx. 1.5 – 3 years",
    image: "stageToddler",
    secondaryImage: "creativeRoom",
    accent: "gold",
    headline: "First steps, in a world made for wonder.",
    intro:
      "A gentle, sensory-rich beginning where little ones build trust, language and confidence through play, rhythm and warm routines.",
    focus: ["Sensory play", "Early language", "Motor skills", "Settling & belonging"],
    overview: [
      "The earliest years shape how a child feels about learning. Our toddler programme is designed around security first: small groups, familiar caregivers, predictable routines and calm, beautiful spaces.",
      "Through songs, stories, textures, movement and open-ended play, children begin to name their world, express needs and enjoy being with others — the foundations everything else is built on.",
    ],
    pillars: [
      { title: "Sensory discovery", body: "Water, sand, clay, sound and light invite children to explore with all their senses." },
      { title: "Language & rhyme", body: "Stories, songs and conversation in a language-rich environment, including Indian rhymes and lullabies." },
      { title: "Movement", body: "Crawling, climbing, balancing and dancing to build strength and coordination." },
      { title: "Social-emotional growth", body: "Learning to share, take turns, separate confidently from parents and feel at home." },
    ],
    approach: [
      { title: "Gentle settling", body: "A phased settling-in period so every child — and parent — transitions at their own pace." },
      { title: "Observation, not testing", body: "Educators observe and document each child's milestones and share them with families." },
      { title: "Partnership with parents", body: "Regular updates and conversations so home and school move in step." },
    ],
    transition:
      "Children move into Pre-Primary with a love for routine, rich early vocabulary and the confidence to explore.",
  },
  {
    slug: "pre-primary",
    index: "02",
    name: "Pre-Primary",
    shortName: "Pre-Primary",
    band: "Nursery · LKG · UKG",
    ages: "Approx. 3 – 6 years",
    image: "stagePreprimary",
    secondaryImage: "montessoriPractical",
    accent: "cyan",
    headline: "Where play grows into purposeful learning.",
    intro:
      "Play-based, inquiry-led learning that builds early literacy, numeracy and curiosity — while keeping childhood joyful.",
    focus: ["Phonics & early reading", "Number sense", "Inquiry through play", "Art, music & movement"],
    overview: [
      "In Pre-Primary, children learn the way they learn best: by doing. Activity corners, outdoor exploration and hands-on materials turn everyday questions into learning moments.",
      "Structured phonics and number work are woven into stories, games and projects, so foundational skills develop naturally alongside creativity, independence and kindness.",
    ],
    pillars: [
      { title: "Foundational literacy", body: "Phonics, storytelling, early writing and a growing love of books." },
      { title: "Foundational numeracy", body: "Counting, patterns, shapes and measurement through manipulatives and games." },
      { title: "Inquiry & discovery", body: "Theme-based explorations of nature, community and the world around them." },
      { title: "Creative expression", body: "Daily art, music, dance and role play to build imagination and confidence." },
    ],
    approach: [
      { title: "Learning centres", body: "Classrooms organised into reading, maths, science, art and role-play corners." },
      { title: "Outdoor learning", body: "Regular time outside for gross motor play, gardening and nature walks." },
      { title: "Portfolios", body: "Work samples, photos and observations that show each child's growth over the year." },
    ],
    transition:
      "Children enter Primary reading simple texts, comfortable with numbers and eager to ask ‘why?’.",
  },
  {
    slug: "primary",
    index: "03",
    name: "Primary School",
    shortName: "Primary",
    band: "Grades 1 – 5",
    ages: "Approx. 6 – 11 years",
    image: "stagePrimary",
    secondaryImage: "primaryWriting",
    accent: "royal",
    headline: "Strong foundations. Bright, curious minds.",
    intro:
      "A balanced curriculum that builds confident readers, writers and problem-solvers — with time to create, move and belong.",
    focus: ["Literacy & numeracy", "Environmental studies", "Languages", "Values & citizenship"],
    overview: [
      "Primary years are about depth and confidence. Children strengthen reading, writing and mathematical thinking while exploring science, society and the environment through connected, real-world themes.",
      "Alongside academics, students take part in art, music, physical education and clubs, and begin to take responsibility in their classrooms and community.",
    ],
    pillars: [
      { title: "Reading & writing", body: "Guided reading, library time and purposeful writing across subjects." },
      { title: "Mathematical thinking", body: "Concrete-to-abstract methods, mental maths and everyday problem-solving." },
      { title: "Exploring the world", body: "Environmental studies, early science experiments and projects on community and culture." },
      { title: "Languages", body: "English, Hindi and additional language options as offered by the school." },
    ],
    approach: [
      { title: "Project-based learning", body: "Cross-curricular projects that connect classroom learning to real questions." },
      { title: "Continuous assessment", body: "Regular, low-stakes checks for understanding, with clear feedback to families." },
      { title: "Character education", body: "Values such as respect, honesty and empathy taught through stories and practice." },
    ],
    transition:
      "Students leave Primary as independent learners, ready for subject-specialist teaching in Middle School.",
  },
  {
    slug: "middle-school",
    index: "04",
    name: "Middle School",
    shortName: "Middle",
    band: "Grades 6 – 8",
    ages: "Approx. 11 – 14 years",
    image: "stageMiddle",
    secondaryImage: "roboticsJunior",
    accent: "cyan",
    headline: "Questions get bigger. So do the possibilities.",
    intro:
      "Subject specialists, hands-on science and technology, and the freedom to discover what genuinely excites each learner.",
    focus: ["Subject specialists", "Lab-based science", "Coding & design", "Leadership opportunities"],
    overview: [
      "Middle School introduces subject-specialist teachers and more rigorous study in mathematics, sciences, social sciences and languages — while keeping learning active and collaborative.",
      "Students work in laboratories and makerspaces, take part in clubs and competitions, and begin to lead through student councils, houses and community initiatives.",
    ],
    pillars: [
      { title: "Sciences", body: "Physics, chemistry and biology concepts explored through experiments and inquiry." },
      { title: "Mathematics", body: "Algebraic thinking, geometry and data handling with real-world application." },
      { title: "Social sciences", body: "History, geography and civics that connect India's story to the wider world." },
      { title: "Technology & design", body: "Coding, robotics and design thinking in dedicated innovation spaces." },
    ],
    approach: [
      { title: "Inquiry & experimentation", body: "Students form hypotheses, test them and present what they learn." },
      { title: "Collaborative projects", body: "Team-based work that builds communication and responsibility." },
      { title: "Mentorship", body: "Each student is supported by a mentor teacher who knows them well." },
    ],
    transition:
      "Students move to Secondary with strong study habits, conceptual clarity and a growing sense of their interests.",
  },
  {
    slug: "secondary",
    index: "05",
    name: "Secondary School",
    shortName: "Secondary",
    band: "Grades 9 – 10",
    ages: "Approx. 14 – 16 years",
    image: "stageSecondary",
    secondaryImage: "scienceLab",
    accent: "gold",
    headline: "Depth, discipline and direction.",
    intro:
      "Rigorous preparation for board examinations, balanced with guidance, wellbeing and the skills to think independently.",
    focus: ["Board readiness", "Analytical thinking", "Career exploration", "Wellbeing"],
    overview: [
      "Secondary years bring focus. Students deepen their understanding across core subjects and develop the study skills, discipline and exam technique needed for board examinations.",
      "Equally important is the person behind the marks. Counselling, career exploration, sports and the arts help students stay balanced and begin to shape their future direction.",
    ],
    pillars: [
      { title: "Core academics", body: "Languages, mathematics, sciences and social sciences taught for understanding." },
      { title: "Exam preparation", body: "Structured revision, practice papers and individual feedback ahead of board examinations." },
      { title: "Career guidance", body: "Interest and aptitude conversations to inform subject choices for Grades 11–12." },
      { title: "Wellbeing", body: "Pastoral care and counselling support through a demanding stage." },
    ],
    approach: [
      { title: "Concept-first teaching", body: "Understanding before memorisation, so knowledge lasts beyond the exam." },
      { title: "Personal academic plans", body: "Targeted support for each student's strengths and gaps." },
      { title: "Balanced schedule", body: "Protected time for sport, arts and clubs, even in examination years." },
    ],
    transition:
      "Students move into Higher Secondary with clarity about their chosen stream and the habits to excel in it.",
  },
  {
    slug: "higher-secondary",
    index: "06",
    name: "Higher Secondary School",
    shortName: "Higher Secondary",
    band: "Grades 11 – 12",
    ages: "Approx. 16 – 18 years",
    image: "stageHigher",
    secondaryImage: "seniorStudy",
    accent: "royal",
    headline: "Preparing for university — and for life.",
    intro:
      "Focused stream-based study, entrance readiness and the independence young adults need for what comes next.",
    focus: ["Stream specialisation", "University guidance", "Research & projects", "Leadership"],
    overview: [
      "In Higher Secondary, students specialise in a chosen stream and study at a depth that prepares them for competitive examinations and university-level learning.",
      "Guidance on higher education pathways in India and abroad, independent research projects and leadership responsibilities help students leave Navira ready for the world.",
    ],
    pillars: [
      { title: "Stream-based study", body: "Science, Commerce and Humanities pathways — final offerings will be confirmed with board affiliation." },
      { title: "University & career guidance", body: "Support with course choices, applications and entrance examination planning." },
      { title: "Independent research", body: "Extended projects that develop inquiry, writing and presentation skills." },
      { title: "Leadership & service", body: "Senior students mentor younger learners and lead school initiatives." },
    ],
    approach: [
      { title: "Seminar-style learning", body: "Discussion-led classes that build independent, critical thinking." },
      { title: "Individual mentoring", body: "Regular one-to-one check-ins on goals, progress and wellbeing." },
      { title: "Real-world exposure", body: "Workshops, talks and experiences that connect study to careers." },
    ],
    transition:
      "Graduates leave as thoughtful, capable young adults — grounded in values and prepared for higher education.",
  },
];

export function getStage(slug: string) {
  return stages.find((s) => s.slug === slug);
}
