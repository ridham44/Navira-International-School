import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Sparkle } from "@/components/brand/orbit-rings";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { MediaFrame } from "@/components/ui/media-frame";
import { Eyebrow, SectionIntro } from "@/components/ui/section-intro";
import type { MediaKey } from "@/lib/media";
import { cn } from "@/lib/utils";

/* ───────────── Section wrapper ───────────── */

const tones = {
  white: "bg-white",
  ivory: "bg-ivory",
  midnight: "starfield bg-midnight text-ivory",
} as const;

export function Section({
  tone = "white",
  className,
  children,
  id,
  labelledBy,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("section-y relative overflow-hidden", tones[tone], className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

/* ───────────── Numbered feature grid ───────────── */

/** Classes that stretch the final tile across any empty trailing cells. */
function lastTileSpan(count: number, columns: 2 | 3 | 4) {
  const sm = count % 2 === 1 ? "sm:col-span-2" : "";
  if (columns === 2) return sm;
  const rem = count % columns;
  const lg =
    columns === 3
      ? ["lg:col-span-1", "lg:col-span-3", "lg:col-span-2"][rem]
      : ["lg:col-span-1", "lg:col-span-4", "lg:col-span-3", "lg:col-span-2"][rem];
  return cn(sm, lg);
}

export function FeatureGrid({
  items,
  columns = 3,
  tone = "light",
  className,
}: {
  items: { title: string; body: string }[];
  columns?: 2 | 3 | 4;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <RevealGroup
      as="ul"
      className={cn(
        "grid gap-px overflow-hidden rounded-[1.75rem] border",
        dark ? "border-white/10 bg-white/10" : "border-midnight/8 bg-midnight/8",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((it, i) => (
        <RevealItem
          as="li"
          key={it.title}
          className={cn(
            "group relative p-8 transition-colors duration-500 lg:p-10",
            dark ? "bg-midnight hover:bg-[#0b2550]" : "bg-white hover:bg-ivory",
            i === items.length - 1 && lastTileSpan(items.length, columns),
          )}
        >
          <span className={cn("font-display text-xs font-semibold tabular-nums", dark ? "text-gold" : "text-gold-deep")}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={cn("mt-6 text-xl font-semibold", dark ? "text-ivory" : "text-midnight")}>{it.title}</h3>
          <p className={cn("mt-3 leading-relaxed", dark ? "text-ivory/65" : "text-haze")}>{it.body}</p>
          <Sparkle
            className={cn(
              "absolute top-8 right-8 size-3 opacity-0 transition-all duration-500 group-hover:rotate-90 group-hover:opacity-100",
              dark ? "text-cyan" : "text-royal",
            )}
          />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

/* ───────────── Editorial image + text ───────────── */

export function SplitStory({
  eyebrow,
  title,
  image,
  children,
  reverse,
  id,
  aspect = "aspect-[4/5]",
}: {
  eyebrow: string;
  title: string | string[];
  image: MediaKey;
  children: ReactNode;
  reverse?: boolean;
  id?: string;
  aspect?: string;
}) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className={cn("group lg:col-span-5", reverse && "lg:order-2 lg:col-start-8")}>
        <MediaFrame image={image} sizes="(min-width: 1024px) 40vw, 100vw" className={cn("rounded-[2rem]", aspect)} />
      </Reveal>
      <div className={cn("lg:col-span-6", reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>
        <SectionIntro id={id} eyebrow={eyebrow} title={title} titleClassName="text-[clamp(2rem,1.2rem+2.4vw,3.4rem)] leading-[1.05] tracking-[-0.03em]" />
        <Reveal delay={0.15} className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-haze">
          {children}
        </Reveal>
      </div>
    </div>
  );
}

/* ───────────── Related links ───────────── */

export function LinkCards({
  eyebrow = "Continue exploring",
  links,
}: {
  eyebrow?: string;
  links: { label: string; href: string; body: string; image?: MediaKey }[];
}) {
  return (
    <div>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <ul className={cn("mt-8 grid gap-5", links.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
        {links.map((l, i) => (
          <li key={l.href}>
            <Reveal delay={i * 0.06} className="h-full">
              <Link
                href={l.href}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-midnight/8 bg-white transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgb(7_27_58/0.4)]"
              >
                {l.image && <MediaFrame image={l.image} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[16/9] rounded-none" />}
                <span className="flex flex-1 items-start justify-between gap-6 p-7">
                  <span>
                    <span className="block font-display text-xl font-semibold text-midnight">{l.label}</span>
                    <span className="mt-2 block text-[0.95rem] leading-relaxed text-haze">{l.body}</span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-midnight/12 text-midnight transition-all duration-500 group-hover:rotate-45 group-hover:border-midnight group-hover:bg-midnight group-hover:text-gold">
                    <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────── Placeholder notice ───────────── */

export function PendingNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-dashed border-gold-deep/40 bg-gold/5 px-5 py-4 text-sm leading-relaxed text-ink/80",
        className,
      )}
    >
      <Sparkle className="mt-1 size-3 shrink-0 text-gold-deep" />
      <span>{children}</span>
    </p>
  );
}
