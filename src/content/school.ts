import type { MediaKey } from "@/lib/media";

/* ───────────── Educational philosophy ───────────── */

export const pillars = [
  {
    key: "academic",
    number: "01",
    title: "Academic Excellence",
    short: "Deep understanding over rote learning.",
    body:
      "Rigorous, concept-first teaching that builds lasting understanding — supported by small-group attention, thoughtful assessment and high expectations for every learner.",
    points: ["Concept-first teaching", "Continuous, meaningful feedback", "Individual learning support"],
  },
  {
    key: "creative",
    number: "02",
    title: "Creative Thinking",
    short: "Curiosity, imagination and the courage to try.",
    body:
      "Projects, design challenges, the arts and open questions that teach children to imagine, experiment, fail safely and try again with confidence.",
    points: ["Inquiry and project-based learning", "Design thinking and making", "Daily creative expression"],
  },
  {
    key: "values",
    number: "03",
    title: "Cultural Values",
    short: "Rooted in India. Open to the world.",
    body:
      "Inspired by विद्या ददाति विनयम् — knowledge gives humility. Respect, empathy, integrity and pride in Indian heritage are lived every day, alongside a genuine respect for every culture.",
    points: ["Indian languages, arts and festivals", "Service and community", "Character and integrity"],
  },
  {
    key: "future",
    number: "04",
    title: "Future Readiness",
    short: "Skills for a world still being invented.",
    body:
      "Digital fluency, communication, collaboration and wellbeing — so students can adapt, lead and thrive in whatever future they choose.",
    points: ["Coding, robotics and AI literacy", "Communication and leadership", "Wellbeing and resilience"],
  },
] as const;

/* ───────────── Campus & facilities ───────────── */

export type Facility = {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  image: MediaKey | null;
  icon: "school" | "flask" | "library" | "monitor" | "trophy" | "palette" | "bus" | "shield";
};

export const facilities: Facility[] = [
  {
    slug: "classrooms",
    title: "Modern Classrooms",
    summary: "Bright, flexible learning spaces designed for collaboration and focus.",
    details: ["Natural light and ventilation", "Flexible seating for group work", "Smart display boards", "Age-appropriate furniture"],
    image: "classroom",
    icon: "school",
  },
  {
    slug: "science-labs",
    title: "Science Laboratories",
    summary: "Dedicated physics, chemistry and biology labs for hands-on inquiry.",
    details: ["Supervised practical work", "Safety-first lab protocols", "Experiment-led learning from Middle School"],
    image: "scienceLab",
    icon: "flask",
  },
  {
    slug: "library",
    title: "Library & Reading Spaces",
    summary: "A calm, inviting home for readers of every age.",
    details: ["Curated collections for each stage", "Reading corners for young learners", "Research and reference section"],
    image: "library",
    icon: "library",
  },
  {
    slug: "computer-labs",
    title: "Computer Laboratories",
    summary: "Digital literacy, coding and creative technology for every stage.",
    details: ["Age-appropriate digital curriculum", "Coding and robotics kits", "Safe, supervised internet access"],
    image: "computerLab",
    icon: "monitor",
  },
  {
    slug: "sports",
    title: "Sports Facilities",
    summary: "Space to run, play, compete and grow stronger together.",
    details: ["Outdoor playfield", "Indoor games and activity areas", "Trained physical education staff"],
    image: "sportsFootball",
    icon: "trophy",
  },
  {
    slug: "creative-spaces",
    title: "Creative Learning Spaces",
    summary: "Studios for art, music, dance and making.",
    details: ["Art and craft studio", "Music and dance rooms", "Makerspace for design projects"],
    image: "creativeCeramics",
    icon: "palette",
  },
  {
    slug: "transport",
    title: "Transportation",
    summary: "Safe, reliable school transport across planned routes.",
    details: ["Routes to be published with the transport policy", "Trained drivers and attendants", "Live tracking (planned)"],
    image: "transport",
    icon: "bus",
  },
  {
    slug: "safety",
    title: "Safety & Security",
    summary: "A secure campus where children are known, seen and cared for.",
    details: ["Controlled campus entry", "CCTV coverage of common areas", "Trained staff and clear safeguarding policies", "First-aid and medical support"],
    image: "safetyWalk",
    icon: "shield",
  },
];

/* ───────────── Beyond academics ───────────── */

export type Activity = {
  title: string;
  tagline: string;
  image: MediaKey;
  tone: "cyan" | "gold" | "royal";
  href: string;
};

export const activities: Activity[] = [
  { title: "Sports", tagline: "Teamwork, fitness and fair play", image: "sportsMatch", tone: "cyan", href: "/beyond-academics/sports" },
  { title: "Music", tagline: "Indian and Western, voice and instrument", image: "music", tone: "cyan", href: "/beyond-academics/arts-culture" },
  { title: "Dance", tagline: "Classical roots, contemporary expression", image: "dance", tone: "gold", href: "/beyond-academics/arts-culture" },
  { title: "Art", tagline: "Paint, clay, craft and design", image: "painting", tone: "gold", href: "/beyond-academics/arts-culture" },
  { title: "Robotics", tagline: "Build, code, test, repeat", image: "robotics", tone: "royal", href: "/beyond-academics/technology-innovation" },
  { title: "Innovation", tagline: "Ideas that solve real problems", image: "innovation", tone: "cyan", href: "/beyond-academics/technology-innovation" },
  { title: "Cultural Celebrations", tagline: "Festivals that bring us together", image: "diwaliKids", tone: "gold", href: "/life/events" },
  { title: "Student Clubs", tagline: "Find your people, follow your passion", image: "publicSpeaking", tone: "royal", href: "/beyond-academics" },
];

export const sportsProgramme = [
  { title: "Football", body: "Skills, tactics and teamwork on the field." },
  { title: "Cricket", body: "Batting, bowling and fielding with structured coaching." },
  { title: "Athletics", body: "Track and field events that build speed and stamina." },
  { title: "Basketball", body: "Fast-paced play that develops coordination and strategy." },
  { title: "Yoga", body: "Strength, flexibility and mindfulness rooted in Indian tradition." },
  { title: "Chess", body: "Concentration, patience and strategic thinking." },
  { title: "Indoor games", body: "Table tennis, carrom and more for every age." },
  { title: "Traditional games", body: "Kho-kho and kabaddi to celebrate Indian sporting heritage." },
];

export const artsProgramme = [
  { title: "Visual arts", body: "Drawing, painting, clay modelling, printmaking and Indian folk art forms." },
  { title: "Music", body: "Vocal and instrumental training across Indian classical and Western traditions." },
  { title: "Dance", body: "Indian classical, folk and contemporary dance." },
  { title: "Theatre & public speaking", body: "Drama, elocution and debate to build voice and confidence." },
  { title: "Heritage & languages", body: "Stories, scripts and traditions that connect students to India's cultural roots." },
  { title: "Festivals", body: "Diwali, Holi, Janmashtami, Onam, Eid, Christmas and more — celebrated together." },
];

export const techProgramme = [
  { title: "Coding", body: "From visual block-based programming in Primary to text-based languages in senior years." },
  { title: "Robotics", body: "Design, build and program robots that sense and respond to their world." },
  { title: "Design thinking", body: "Empathise, define, ideate, prototype and test real-world solutions." },
  { title: "AI & data literacy", body: "Understanding how intelligent systems work — and how to use them responsibly." },
  { title: "Digital citizenship", body: "Online safety, privacy and respectful digital behaviour." },
  { title: "Innovation challenges", body: "Hackathons, science fairs and maker projects that turn ideas into prototypes." },
];

/* ───────────── Life at Navira ───────────── */

export const lifeMoments: { title: string; caption: string; image: MediaKey; category: string }[] = [
  { title: "Festival of lights", caption: "Diwali diyas lit together by every class.", image: "diyaGirl", category: "Celebrations" },
  { title: "On the field", caption: "Every child plays. Every child belongs to a team.", image: "sportsFootball", category: "Sports" },
  { title: "On stage", caption: "Classical dance that carries centuries of story.", image: "dance", category: "Arts" },
  { title: "In the lab", caption: "Questions tested, answers discovered.", image: "scienceKids", category: "Academics" },
  { title: "Building together", caption: "Robotics teams designing their next idea.", image: "roboticsJunior", category: "Innovation" },
  { title: "Colours of Holi", caption: "Spring arrives in every colour imaginable.", image: "holi", category: "Celebrations" },
  { title: "Friendships", caption: "The people you grow up with.", image: "friendship", category: "Community" },
  { title: "Quiet focus", caption: "Learning that happens one page at a time.", image: "classroomStudy", category: "Academics" },
  { title: "Little hands, big ideas", caption: "Art that starts with curiosity.", image: "artHands", category: "Arts" },
];

export const eventsCalendar = [
  { month: "Jun", title: "New academic session begins", type: "Academic", body: "Orientation and settling-in for new families." },
  { month: "Aug", title: "Independence Day", type: "National", body: "Flag hoisting, songs and student-led tributes." },
  { month: "Sep", title: "Science & Innovation Fair", type: "Academic", body: "Student projects, models and prototypes on display." },
  { month: "Oct", title: "Navratri & Dussehra", type: "Cultural", body: "Garba, stories of Ram and celebration of good over evil." },
  { month: "Nov", title: "Diwali Celebrations", type: "Cultural", body: "Rangoli, diyas and the joy of giving." },
  { month: "Dec", title: "Annual Sports Meet", type: "Sports", body: "Athletics, team events and house competitions." },
  { month: "Jan", title: "Republic Day & Annual Day", type: "National", body: "Celebrating the Constitution, and our students on stage." },
  { month: "Mar", title: "Holi & Spring Showcase", type: "Cultural", body: "Colours, music and an exhibition of the year's work." },
];

/* ───────────── News ───────────── */

export type NewsItem = {
  slug: string;
  title: string;
  category: "Announcement" | "Event" | "Article" | "Achievement";
  dateLabel: string;
  excerpt: string;
  image: MediaKey;
  /** Sample items are labelled in the UI until replaced with real news. */
  sample: true;
  body: string[];
};

export const news: NewsItem[] = [
  {
    slug: "why-play-based-learning-matters",
    title: "Why play-based learning matters in the early years",
    category: "Article",
    dateLabel: "Educational article",
    excerpt:
      "Play is not a break from learning — for young children, it is learning. Here is how purposeful play builds language, numeracy and confidence.",
    image: "montessoriPractical",
    sample: true,
    body: [
      "Children under six learn primarily through their senses and through play. When a child builds a tower, pours water or acts out a story, they are testing ideas, solving problems and practising language.",
      "Purposeful play is planned. Educators set up materials and invitations that target specific skills — counting, sorting, rhyming, fine motor control — while leaving room for the child to lead.",
      "Research in early childhood consistently links rich play experiences with stronger self-regulation, vocabulary and social skills. That is why play sits at the heart of our early years programme.",
    ],
  },
  {
    slug: "admissions-enquiries-2027",
    title: "Admission enquiries for the upcoming academic year",
    category: "Announcement",
    dateLabel: "Sample announcement",
    excerpt:
      "Families can now register their interest online. Our admissions team will share timelines, visit slots and fee details as they are confirmed.",
    image: "classroom",
    sample: true,
    body: [
      "We welcome families to register their interest through the admission enquiry form. Submitting an enquiry does not confirm admission or reserve a seat.",
      "Our admissions team will contact you with the process, timelines, campus visit opportunities and fee information as soon as these are confirmed.",
    ],
  },
  {
    slug: "diwali-at-navira",
    title: "A festival of lights, learning and togetherness",
    category: "Event",
    dateLabel: "Sample event",
    excerpt:
      "How we plan to celebrate Diwali — through rangoli, storytelling, diya painting and conversations about kindness and giving.",
    image: "diyaGirl",
    sample: true,
    body: [
      "Festivals are living classrooms. Our Diwali celebrations are designed to combine joy with meaning — the stories behind the festival, the art of rangoli, and the values of generosity and light over darkness.",
      "Students across stages will take part in age-appropriate activities, from diya painting in Pre-Primary to community service projects led by senior students.",
    ],
  },
  {
    slug: "learning-to-code-early",
    title: "Learning to code before learning to type",
    category: "Article",
    dateLabel: "Educational article",
    excerpt:
      "Computational thinking can begin long before a child sits at a computer. Here's how we introduce it, stage by stage.",
    image: "innovation",
    sample: true,
    body: [
      "Computational thinking — breaking problems into steps, spotting patterns and testing solutions — can be developed through games, stories and unplugged activities in the early years.",
      "As children grow, these ideas move into block-based programming and robotics, and later into text-based languages and real-world projects.",
    ],
  },
  {
    slug: "science-innovation-fair",
    title: "Science & Innovation Fair: an invitation to wonder",
    category: "Event",
    dateLabel: "Sample event",
    excerpt:
      "Our annual fair will showcase student-led experiments, models and prototypes. Details will be shared with families closer to the date.",
    image: "scienceKids",
    sample: true,
    body: [
      "The Science & Innovation Fair gives every student a chance to ask a question and pursue it — then share what they discovered with the community.",
      "Projects will span the sciences, technology, environment and design. Dates and participation details will be announced to families.",
    ],
  },
  {
    slug: "values-in-everyday-learning",
    title: "विद्या ददाति विनयम्: values in everyday learning",
    category: "Article",
    dateLabel: "Educational article",
    excerpt:
      "Our motto reminds us that true knowledge brings humility. Here is how that idea shapes classrooms, conversations and character.",
    image: "uniformGirl",
    sample: true,
    body: [
      "The Sanskrit verse विद्या ददाति विनयम् — knowledge gives humility — is a reminder that education is about who we become, not only what we know.",
      "In practice, this means classrooms where questions are welcomed, where students listen to one another, and where success is measured by growth and character as well as grades.",
    ],
  },
];

export function getNews(slug: string) {
  return news.find((n) => n.slug === slug);
}

/* ───────────── Admissions ───────────── */

export const admissionSteps = [
  { title: "Enquire", body: "Submit the online enquiry form. Our admissions team will reach out to understand your child's needs." },
  { title: "Visit & interact", body: "Tour the campus, meet our educators and, where appropriate, an informal interaction with your child." },
  { title: "Apply & submit documents", body: "Complete the application form and share the required documents for verification." },
  { title: "Confirmation", body: "Receive the admission decision. On acceptance, complete the formalities to confirm your child's place." },
];

export const requiredDocuments = [
  "Birth certificate of the child",
  "Recent passport-size photographs of the child and parents",
  "Aadhaar card of the child and parents (if available)",
  "Address proof",
  "Previous school report card (Grade 1 onwards)",
  "Transfer certificate from the previous school (where applicable)",
  "Medical and immunisation records",
];

export const importantInfo = [
  "Age criteria for each stage will follow the applicable board and state guidelines once affiliation is confirmed.",
  "Submitting an enquiry does not guarantee admission or reserve a seat.",
  "Fee structure and admission timelines will be shared directly by the admissions office.",
  "Admission is subject to seat availability and document verification.",
];

export const faqs = [
  {
    q: "Which board will Navira be affiliated with?",
    a: "Board affiliation will be announced once it is confirmed. Navira does not currently claim affiliation with any board. Please register your interest and we will keep you informed.",
    group: "Admissions",
  },
  {
    q: "Which grades does Navira offer?",
    a: "Navira is planned as a through-school from the early years (pre-toddler and toddler) to Grade 12 (Higher Secondary). Stage-wise availability will be confirmed by the admissions office.",
    group: "Academics",
  },
  {
    q: "How do I begin the admission process?",
    a: "Start by submitting the online admission enquiry. Our team will contact you to share the process, timelines, a campus visit and next steps.",
    group: "Admissions",
  },
  {
    q: "What documents are needed for admission?",
    a: "Typically a birth certificate, photographs, address proof, previous school records and a transfer certificate where applicable. The full list is on the Admission Process page.",
    group: "Admissions",
  },
  {
    q: "What is the fee structure?",
    a: "Fee details will be shared directly by the admissions office once confirmed. We do not publish provisional fees.",
    group: "Admissions",
  },
  {
    q: "Is school transport available?",
    a: "Transport is planned across defined routes with trained drivers and attendants. Routes and charges will be published with the transport policy.",
    group: "Campus",
  },
  {
    q: "How does the school keep children safe?",
    a: "Safety is designed into the campus: controlled entry, CCTV coverage of common areas, trained staff, clear safeguarding policies and first-aid support.",
    group: "Campus",
  },
  {
    q: "What activities are available beyond academics?",
    a: "Sports, music, dance, visual arts, theatre, robotics, coding, clubs and cultural celebrations are part of school life at every stage.",
    group: "Student life",
  },
  {
    q: "Can we visit the campus before applying?",
    a: "Yes. Once you submit an enquiry, the admissions team will help you schedule a visit when campus tours are open.",
    group: "Admissions",
  },
];

/* ───────────── Leadership (structure only — no invented profiles) ───────────── */

export const leadershipRoles = [
  { role: "Founder & Chairperson", focus: "Vision, governance and long-term direction of the institution." },
  { role: "Principal", focus: "Academic leadership, school culture and the day-to-day life of the school." },
  { role: "Academic Director", focus: "Curriculum design, teaching quality and professional development." },
  { role: "Head of Early Years", focus: "The Pre-Toddler, Toddler and Pre-Primary programmes." },
  { role: "Head of Student Wellbeing", focus: "Pastoral care, counselling and safeguarding." },
  { role: "Admissions Lead", focus: "Guiding families through enquiry, visits and admission." },
];
