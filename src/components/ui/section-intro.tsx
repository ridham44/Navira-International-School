import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "eyebrow inline-flex items-center gap-3",
        tone === "light" ? "text-gold-soft" : "text-gold-deep",
        className,
      )}
    >
      <span aria-hidden className={cn("h-px w-8", tone === "light" ? "bg-gold/70" : "bg-gold")} />
      {children}
    </p>
  );
}

type SectionIntroProps = {
  eyebrow: string;
  title: string | string[];
  lede?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2";
  aside?: ReactNode;
  id?: string;
};

/** Consistent eyebrow + animated headline + lede block used to open sections. */
export function SectionIntro({
  eyebrow,
  title,
  lede,
  tone = "dark",
  align = "left",
  className,
  titleClassName,
  as = "h2",
  aside,
  id,
}: SectionIntroProps) {
  const lines = Array.isArray(title) ? title : [title];
  const light = tone === "light";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        aside && "md:flex-row md:items-end md:justify-between md:gap-16",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-6", align === "center" && "items-center")}>
        <Reveal y={12}>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitHeading
          id={id}
          as={as}
          lines={lines}
          className={cn(
            "max-w-[18ch] text-headline font-semibold",
            light ? "text-ivory" : "text-midnight",
            titleClassName,
          )}
        />
        {lede && (
          <Reveal delay={0.15}>
            <div className={cn("max-w-[58ch] text-lede", light ? "text-ivory/70" : "text-haze")}>{lede}</div>
          </Reveal>
        )}
      </div>
      {aside && <Reveal delay={0.2} className="shrink-0">{aside}</Reveal>}
    </div>
  );
}
