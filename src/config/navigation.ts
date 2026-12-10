import { stages } from "@/content/academics";

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & {
  children?: NavLink[];
  /** Desktop placement: the slim utility bar above the main bar. */
  utility?: boolean;
  /** Renders the large academics mega menu instead of a simple dropdown. */
  mega?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/", utility: true },
  {
    label: "About Navira",
    href: "/about",
    children: [
      { label: "About Us", href: "/about", description: "Who we are and what we believe" },
      { label: "Vision & Mission", href: "/about/vision-mission", description: "The purpose that guides us" },
      { label: "Leadership", href: "/about/leadership", description: "The people shaping Navira" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    mega: true,
    children: [
      { label: "Academic Overview", href: "/academics", description: "One journey from first steps to Grade 12" },
      ...stages.map((s) => ({ label: s.name, href: `/academics/${s.slug}`, description: s.band })),
    ],
  },
  { label: "Campus & Facilities", href: "/campus" },
  {
    label: "Beyond Academics",
    href: "/beyond-academics",
    children: [
      { label: "Sports & Activities", href: "/beyond-academics/sports", description: "Fitness, teamwork and fair play" },
      { label: "Arts & Culture", href: "/beyond-academics/arts-culture", description: "Music, dance, art and heritage" },
      { label: "Technology & Innovation", href: "/beyond-academics/technology-innovation", description: "Coding, robotics and design" },
    ],
  },
  {
    label: "Life at Navira",
    href: "/life",
    children: [
      { label: "Events & Celebrations", href: "/life/events", description: "Festivals and milestones through the year" },
      { label: "Gallery", href: "/life/gallery", description: "Moments from school life" },
    ],
  },
  { label: "News & Updates", href: "/news", utility: true },
  { label: "Contact", href: "/contact", utility: true },
];

export const admissionsNav: NavLink[] = [
  { label: "Admissions", href: "/admissions" },
  { label: "Admission Process", href: "/admissions/process" },
  { label: "FAQs", href: "/faqs" },
];

export const footerNav = {
  school: [
    { label: "About Us", href: "/about" },
    { label: "Vision & Mission", href: "/about/vision-mission" },
    { label: "Leadership", href: "/about/leadership" },
    { label: "Campus & Facilities", href: "/campus" },
    { label: "News & Updates", href: "/news" },
  ],
  academics: [
    { label: "Academic Overview", href: "/academics" },
    ...stages.map((s) => ({ label: s.name, href: `/academics/${s.slug}` })),
  ],
  life: [
    { label: "Sports & Activities", href: "/beyond-academics/sports" },
    { label: "Arts & Culture", href: "/beyond-academics/arts-culture" },
    { label: "Technology & Innovation", href: "/beyond-academics/technology-innovation" },
    { label: "Events & Celebrations", href: "/life/events" },
    { label: "Gallery", href: "/life/gallery" },
  ],
  admissions: [
    { label: "Admissions", href: "/admissions" },
    { label: "Admission Process", href: "/admissions/process" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Notice", href: "/privacy" },
  ],
} as const;
