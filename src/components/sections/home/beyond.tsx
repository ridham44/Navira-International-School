import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Sparkle } from "@/components/brand/orbit-rings";
import { Reveal } from "@/components/motion/reveal";
import { CtaLink } from "@/components/ui/cta";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import { activities, type Activity } from "@/content/school";
import { cn } from "@/lib/utils";

const tone: Record<Activity["tone"], { wash: string; chip: string; label: string }> = {
  cyan: { wash: "from-[#06364a]/90 via-[#0b5f78]/25", chip: "bg-cyan text-midnight", label: "text-cyan" },
  gold: { wash: "from-[#3a2a0c]/90 via-[#6b4f1c]/25", chip: "bg-gold text-midnight", label: "text-gold-soft" },
  royal: { wash: "from-midnight/95 via-royal/30", chip: "bg-royal text-ivory", label: "text-[#8fbcf5]" },
};

/* Grid placement for the 8 tiles on large screens (4-column, 15rem rows). */
const layout = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
];

function Marquee() {
  const words = ["Sports", "Music", "Dance", "Art", "Robotics", "Innovation", "Celebrations", "Clubs"];
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden>
      {words.map((w, i) => (
        <span key={w} className="flex items-center gap-10">
          <span
            className={cn(
              "font-display text-[clamp(3rem,7vw,6.5rem)] leading-none font-semibold tracking-[-0.04em]",
              i % 2 ? "text-transparent [-webkit-text-stroke:1.5px_var(--color-midnight)]" : "text-midnight",
            )}
          >
            {w}
          </span>
          <Sparkle className={cn("size-8", i % 3 === 0 ? "text-gold" : i % 3 === 1 ? "text-cyan" : "text-royal")} />
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative flex overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="flex animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}

export function BeyondAcademics() {
  return (
    <section aria-labelledby="beyond-title" className="section-y relative overflow-hidden bg-white">
      <Marquee />
      <div className="container-x mt-16">
        <SectionIntro
          id="beyond-title"
          eyebrow="Beyond academics"
          title="Find your spark. Then chase it."
          lede="Sport, the arts, technology and culture are not extras at Navira — they are where confidence, teamwork and identity are built."
          aside={<CtaLink href="/beyond-academics">See every programme</CtaLink>}
        />

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-4">
          {activities.map((a, i) => {
            const t = tone[a.tone];
            return (
              <li key={a.title} className={cn("min-h-[18rem] sm:min-h-[20rem] lg:min-h-0", layout[i])}>
                <Reveal delay={(i % 4) * 0.06} className="h-full">
                  <Link href={a.href} className="group block h-full">
                    <MediaFrame
                      image={a.image}
                      sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                      className="h-full rounded-[1.5rem]"
                    >
                      <div className={cn("absolute inset-0 bg-gradient-to-t to-transparent", t.wash)} />
                      <span
                        className={cn(
                          "absolute top-4 right-4 grid size-10 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45",
                          t.chip,
                        )}
                      >
                        <ArrowUpRight className="size-4" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <p className={cn("eyebrow", t.label)}>{String(i + 1).padStart(2, "0")}</p>
                        <h3
                          className={cn(
                            "mt-2 font-semibold text-ivory",
                            i === 0 ? "text-[clamp(2rem,3.4vw,3.25rem)] leading-none tracking-tight" : "text-2xl",
                          )}
                        >
                          {a.title}
                        </h3>
                        <p className="mt-2 max-h-0 overflow-hidden text-sm text-ivory/80 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100 group-focus-visible:max-h-12 group-focus-visible:opacity-100 max-lg:max-h-12 max-lg:opacity-100">
                          {a.tagline}
                        </p>
                      </div>
                    </MediaFrame>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
