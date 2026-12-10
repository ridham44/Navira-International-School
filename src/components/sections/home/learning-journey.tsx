"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { CtaLink } from "@/components/ui/cta";
import { SectionIntro } from "@/components/ui/section-intro";
import { stages } from "@/content/academics";
import { media } from "@/lib/media";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const accentText = { cyan: "text-cyan", gold: "text-gold", royal: "text-royal" } as const;
const accentBg = { cyan: "bg-cyan", gold: "bg-gold", royal: "bg-royal" } as const;

export function LearningJourney() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stages[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (i + delta + stages.length) % stages.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="journey" aria-labelledby="journey-title" className="section-y relative overflow-hidden bg-white">
      <div className="container-x">
        <SectionIntro
          id="journey-title"
          eyebrow="The learning journey"
          title={["Every Age. Every Stage.", "Every Possibility."]}
          lede="Six connected stages, one continuous philosophy. Each stage builds on the last, so children grow with confidence from their very first steps to their final year."
          aside={
            <CtaLink href="/academics" variant="outline">
              Academic overview
            </CtaLink>
          }
        />

        {/* ── Desktop: interactive orbit timeline ── */}
        <div className="mt-20 hidden grid-cols-12 gap-10 lg:grid">
          <div role="tablist" aria-orientation="vertical" aria-label="Learning stages" className="relative col-span-5">
            <span aria-hidden className="absolute top-4 bottom-4 left-[1.1875rem] w-px bg-gradient-to-b from-gold/0 via-midnight/12 to-gold/0" />
            {stages.map((s, i) => {
              const selected = i === active;
              return (
                <div key={s.slug} className="relative">
                  <button
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`${uid}-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`${uid}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onPointerEnter={() => setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className="group flex w-full items-start gap-6 py-4 text-left"
                  >
                    <span
                      className={cn(
                        "relative z-10 mt-1 grid size-10 shrink-0 place-items-center rounded-full border font-display text-xs font-semibold tabular-nums transition-all duration-500",
                        selected
                          ? "border-midnight bg-midnight text-gold shadow-[0_0_0_6px_rgb(214_174_98/0.18)]"
                          : "border-midnight/12 bg-white text-haze group-hover:border-midnight/30",
                      )}
                    >
                      {s.index}
                    </span>
                    <span className="flex-1">
                      <span
                        className={cn(
                          "block font-display text-[1.65rem] leading-tight font-semibold tracking-tight transition-colors duration-500",
                          selected ? "text-midnight" : "text-midnight/35 group-hover:text-midnight/60",
                        )}
                      >
                        {s.name}
                      </span>
                      <span className="mt-1 block text-sm text-haze">
                        {s.band} · {s.ages}
                      </span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {selected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="overflow-hidden pl-16"
                      >
                        <p className="max-w-[44ch] pb-2 text-[0.98rem] leading-relaxed text-haze">{s.intro}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${active}`}
            className="relative col-span-7"
          >
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-mist">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={stage.slug}
                  initial={{ opacity: 0, scale: 1.08, clipPath: "inset(0% 0% 0% 100% round 2rem)" }}
                  animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={media[stage.image].src}
                    alt={media[stage.image].alt}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: media[stage.image].focus }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/25 to-transparent" />
                </motion.div>
              </AnimatePresence>

              <span
                aria-hidden
                className="pointer-events-none absolute -top-6 right-6 font-display text-[11rem] leading-none font-semibold text-white/10 [-webkit-text-stroke:1px_rgb(255_255_255/0.35)]"
              >
                {stage.index}
              </span>

              <div className="absolute inset-x-0 bottom-0 grid grid-cols-[1fr_auto] items-end gap-8 p-10 text-ivory">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={stage.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <p className={cn("eyebrow", accentText[stage.accent])}>Learning focus</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {stage.focus.map((f) => (
                        <li
                          key={f}
                          className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm text-ivory backdrop-blur-sm"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
                <Link
                  href={`/academics/${stage.slug}`}
                  className="group grid size-24 shrink-0 place-items-center rounded-full bg-ivory text-center font-display text-xs font-semibold text-midnight transition-transform duration-500 hover:scale-105"
                >
                  <span className="flex flex-col items-center gap-1">
                    Explore
                    <ArrowRight className="size-4 text-royal transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="sr-only"> {stage.name}</span>
                </Link>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2" aria-hidden>
              {stages.map((s, i) => (
                <span
                  key={s.slug}
                  className={cn(
                    "h-1 rounded-full transition-all duration-500",
                    i === active ? cn("w-10", accentBg[s.accent]) : "w-4 bg-midnight/10",
                  )}
                />
              ))}
              <span className="ml-auto text-sm text-haze">Ages and grade bands are indicative.</span>
            </div>
          </div>
        </div>

        {/* ── Mobile & tablet: swipeable stage cards ── */}
        <div className="-mx-[clamp(1.25rem,4vw,3rem)] mt-14 lg:hidden">
          <ol className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-6 [scrollbar-width:none]">
            {stages.map((s) => (
              <li key={s.slug} className="w-[82%] shrink-0 snap-center sm:w-[60%]">
                <Link href={`/academics/${s.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-mist">
                    <Image
                      src={media[s.image].src}
                      alt={media[s.image].alt}
                      fill
                      sizes="(min-width: 640px) 60vw, 82vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: media[s.image].focus }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/20 to-transparent" />
                    <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-semibold text-midnight">
                      {s.index} / 06
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                      <p className={cn("eyebrow", accentText[s.accent])}>{s.band}</p>
                      <h3 className="mt-3 text-2xl font-semibold">{s.name}</h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ivory/80">{s.intro}</p>
                      <span className="mt-4 inline-flex items-center gap-2 font-display text-sm font-medium text-gold-soft">
                        Explore stage <ArrowRight className="size-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
          <p className="px-[clamp(1.25rem,4vw,3rem)] text-sm text-haze">Swipe to explore all six stages · Ages are indicative.</p>
        </div>
      </div>
    </section>
  );
}
