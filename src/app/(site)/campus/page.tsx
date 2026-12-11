import { Bus, Check, FlaskConical, Library, Monitor, Palette, School, ShieldCheck, Trophy } from "lucide-react";
import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { LinkCards, PendingNote, Section } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import { facilities, type Facility } from "@/content/school";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Campus & Facilities",
  description:
    "Classrooms, laboratories, library, sports, creative studios, transport and safety at Navira International School.",
  alternates: { canonical: "/campus" },
};

const icons: Record<Facility["icon"], typeof School> = {
  school: School,
  flask: FlaskConical,
  library: Library,
  monitor: Monitor,
  trophy: Trophy,
  palette: Palette,
  bus: Bus,
  shield: ShieldCheck,
};

export default function CampusPage() {
  const spaces = facilities.filter((f) => f.slug !== "safety" && f.slug !== "transport");
  const safety = facilities.find((f) => f.slug === "safety")!;
  const transport = facilities.find((f) => f.slug === "transport")!;

  return (
    <>
      <PageHero
        id="campus-title"
        eyebrow="Campus & Facilities"
        title={["Spaces that", "invite discovery."]}
        goldLine={1}
        lede="Light-filled classrooms, purposeful laboratories, calm reading spaces and open fields — a campus designed around how children learn, play and grow."
        crumbs={[{ label: "Campus & Facilities" }]}
        image="campusExterior"
        secondaryImage="library"
      />

      <nav aria-label="Facilities on this page" className="sticky top-0 z-30 border-y border-midnight/8 bg-white/90 backdrop-blur-xl">
        <ul className="container-x flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
          {facilities.map((f) => (
            <li key={f.slug} className="shrink-0">
              <a
                href={`#facility-${f.slug}`}
                className="block rounded-full px-4 py-2 text-sm text-haze transition-colors hover:bg-ivory hover:text-midnight"
              >
                {f.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section labelledBy="campus-spaces">
        <SectionIntro id="campus-spaces" eyebrow="Learning spaces" title="Every space has a purpose." />
        <div className="mt-20 space-y-24 lg:space-y-32">
          {spaces.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <article id={`facility-${f.slug}`} key={f.slug} className="grid scroll-mt-40 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className={cn("group lg:col-span-7", i % 2 && "lg:order-2 lg:col-start-6")}>
                  <MediaFrame image={f.image!} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[16/11] rounded-[2rem]" />
                </Reveal>
                <Reveal delay={0.1} className={cn("lg:col-span-5", i % 2 && "lg:order-1 lg:col-start-1")}>
                  <span className="grid size-14 place-items-center rounded-2xl bg-ivory text-royal">
                    <Icon className="size-6" strokeWidth={1.5} />
                  </span>
                  <h2 className="mt-6 text-[clamp(1.9rem,1.3rem+1.8vw,2.9rem)] leading-[1.05] font-semibold tracking-tight text-midnight">
                    {f.title}
                  </h2>
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-haze">{f.summary}</p>
                  <ul className="mt-8 space-y-3">
                    {f.details.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-midnight">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-royal/10 text-royal">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="midnight" labelledBy="campus-safety">
        <div className="grid gap-16 lg:grid-cols-2">
          {[safety, transport].map((f) => {
            const Icon = icons[f.icon];
            return (
              <article id={`facility-${f.slug}`} key={f.slug} className="scroll-mt-40">
                <Reveal className="group">
                  <MediaFrame image={f.image!} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[16/10] rounded-[2rem]" />
                </Reveal>
                <Reveal delay={0.1} className="mt-10">
                  <span className="grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold">
                    <Icon className="size-6" strokeWidth={1.5} />
                  </span>
                  <h2 id={f.slug === "safety" ? "campus-safety" : undefined} className="mt-6 text-title font-semibold text-ivory">
                    {f.title}
                  </h2>
                  <p className="mt-3 max-w-[48ch] text-ivory/70">{f.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {f.details.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-ivory/85">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="ivory">
        <Reveal>
          <PendingNote>
            Campus photography shown is conceptual. Detailed facility specifications, campus address and virtual tour
            will be published once confirmed.
          </PendingNote>
        </Reveal>
        <div className="mt-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <SectionIntro eyebrow="Visit us" title="See it for yourself." titleClassName="text-title" />
          <CtaLink href="/admissions">Request a campus visit</CtaLink>
        </div>
        <div className="mt-20">
          <LinkCards
            links={[
              { label: "Beyond Academics", href: "/beyond-academics", body: "Sport, arts, technology and culture.", image: "basketball" },
              { label: "Life at Navira", href: "/life", body: "Celebrations, events and everyday moments.", image: "diwaliKids" },
              { label: "Academics", href: "/academics", body: "Six stages, one continuous journey.", image: "classroom" },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
