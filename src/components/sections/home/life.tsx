"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import { lifeMoments } from "@/content/school";
import { cn } from "@/lib/utils";

/* Alternating frame shapes give the strip a skyline rhythm. */
const shapes = [
  { width: "w-[78vw] sm:w-[22rem]", aspect: "aspect-[3/4]" },
  { width: "w-[86vw] sm:w-[30rem]", aspect: "aspect-[4/3]" },
  { width: "w-[78vw] sm:w-[20rem]", aspect: "aspect-[4/5]" },
];

const links = [
  { label: "Events & Celebrations", href: "/life/events", body: "Festivals, national days and milestones through the year." },
  { label: "Gallery", href: "/life/gallery", body: "Moments from classrooms, fields and stages." },
  { label: "News & Updates", href: "/news", body: "Announcements, stories and achievements as they happen." },
];

export function LifeAtNavira() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 640), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="life-title" className="section-y relative overflow-hidden bg-ivory">
      <div className="container-x">
        <SectionIntro
          id="life-title"
          eyebrow="Life at Navira"
          title="The moments that make a childhood."
          lede="Celebrations, friendships, first performances and hard-won goals. School life is the story children carry with them."
          aside={
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                disabled={edge.start}
                aria-label="Previous moments"
                className="grid size-12 place-items-center rounded-full border border-midnight/15 text-midnight transition-colors hover:border-midnight hover:bg-midnight hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-midnight"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                disabled={edge.end}
                aria-label="Next moments"
                className="grid size-12 place-items-center rounded-full border border-midnight/15 text-midnight transition-colors hover:border-midnight hover:bg-midnight hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-midnight"
              >
                <ArrowRight className="size-5" />
              </button>
            </div>
          }
        />
      </div>

      <ul
        ref={track}
        aria-label="Moments from school life"
        className="mt-16 flex snap-x snap-mandatory items-end gap-5 bleed-x overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] sm:gap-7"
      >
        {lifeMoments.map((m, i) => (
          <li key={m.title} className={cn("group shrink-0 snap-start", shapes[i % shapes.length].width)}>
            <figure>
              <MediaFrame
                image={m.image}
                sizes="(min-width: 640px) 30rem, 86vw"
                className={cn("rounded-[1.5rem]", shapes[i % shapes.length].aspect)}
              >
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-midnight backdrop-blur">
                  {m.category}
                </span>
              </MediaFrame>
              <figcaption className="mt-4">
                <p className="font-display text-lg font-semibold text-midnight">{m.title}</p>
                <p className="mt-1 text-sm text-haze">{m.caption}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="container-x mt-16">
        <ul className="grid gap-px overflow-hidden rounded-[1.5rem] border border-midnight/8 bg-midnight/8 md:grid-cols-3">
          {links.map((l, i) => (
            <li key={l.href}>
              <Reveal delay={i * 0.08} className="h-full">
                <Link href={l.href} className="group flex h-full items-start justify-between gap-6 bg-ivory p-8 transition-colors hover:bg-white">
                  <span>
                    <span className="block font-display text-xl font-semibold text-midnight">{l.label}</span>
                    <span className="mt-2 block text-[0.95rem] text-haze">{l.body}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-royal transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
