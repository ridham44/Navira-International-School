"use client";

import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { OrbitRings } from "@/components/brand/orbit-rings";
import type { NavLink } from "@/config/navigation";
import { stages } from "@/content/academics";
import { media } from "@/lib/media";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function SimpleDropdown({
  id,
  items,
  onNavigate,
  onPointerEnter,
}: {
  id: string;
  items: NavLink[];
  onNavigate: () => void;
  onPointerEnter: () => void;
}) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 6, filter: "blur(4px)", transition: { duration: 0.18 } }}
      transition={{ duration: 0.35, ease: EASE }}
      onPointerEnter={onPointerEnter}
      className="absolute top-full left-1/2 w-[19rem] -translate-x-1/2 pt-4"
    >
      <div className="overflow-hidden rounded-2xl border border-midnight/8 bg-white p-2 shadow-[0_30px_80px_-30px_rgb(7_27_58/0.35)]">
        <ul>
          {items.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onNavigate={onNavigate}
                className="group flex items-start justify-between gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-ivory"
              >
                <span>
                  <span className="block font-display text-[0.9375rem] font-medium text-midnight">{child.label}</span>
                  {child.description && (
                    <span className="mt-0.5 block text-[0.8125rem] leading-snug text-haze">{child.description}</span>
                  )}
                </span>
                <ArrowRight className="mt-1 size-4 shrink-0 -translate-x-2 text-royal opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function AcademicsMegaMenu({
  id,
  onNavigate,
  onPointerEnter,
}: {
  id: string;
  onNavigate: () => void;
  onPointerEnter: () => void;
}) {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  const img = media[stage.image];

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0, transition: { duration: 0.25, ease: EASE } }}
      transition={{ duration: 0.5, ease: EASE }}
      onPointerEnter={onPointerEnter}
      className="absolute inset-x-0 top-full overflow-hidden border-t border-midnight/6 bg-white shadow-[0_40px_80px_-40px_rgb(7_27_58/0.4)]"
    >
      <div className="container-x grid grid-cols-12 gap-10 py-10">
        <div className="relative col-span-3 flex flex-col justify-between overflow-hidden rounded-3xl bg-midnight p-7 text-ivory">
          <OrbitRings tone="light" className="absolute -right-24 -bottom-24 size-72 opacity-70" />
          <div className="relative">
            <p className="eyebrow text-gold-soft">Academics</p>
            <p className="mt-4 font-display text-2xl leading-tight font-semibold">
              One continuous journey, from first steps to Grade 12.
            </p>
          </div>
          <Link
            href="/academics"
            onNavigate={onNavigate}
            className="group relative mt-10 inline-flex items-center gap-2 font-display text-sm font-medium text-gold-soft"
          >
            <span className="link-underline">Academic overview</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="col-span-5 grid content-start gap-1">
          {stages.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/academics/${s.slug}`}
                onNavigate={onNavigate}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 rounded-2xl px-4 py-3 transition-colors",
                  active === i ? "bg-ivory" : "hover:bg-ivory/60",
                )}
              >
                <span className={cn("font-display text-xs font-semibold tabular-nums", active === i ? "text-royal" : "text-haze")}>
                  {s.index}
                </span>
                <span>
                  <span className="block font-display text-[0.98rem] font-medium text-midnight">{s.name}</span>
                  <span className="block text-[0.8125rem] text-haze">{s.band}</span>
                </span>
                <ArrowRight
                  className={cn(
                    "size-4 text-royal transition-all duration-300",
                    active === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="relative col-span-4 overflow-hidden rounded-3xl bg-mist">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={stage.slug}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="absolute inset-0"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="30vw"
                className="object-cover"
                style={{ objectPosition: img.focus }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                <p className="eyebrow text-gold-soft">{stage.ages}</p>
                <p className="mt-3 max-w-[30ch] text-[0.95rem] leading-relaxed text-ivory/85">{stage.intro}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

