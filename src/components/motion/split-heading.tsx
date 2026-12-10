"use client";

import { motion } from "motion/react";
import { Fragment } from "react";

import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type Line = { text: string; className?: string; wordClassName?: string };

type SplitHeadingProps = {
  lines: (string | Line)[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  /** Animate on mount (hero) instead of when scrolled into view. */
  immediate?: boolean;
  stagger?: number;
  id?: string;
};

/**
 * Word-by-word masked reveal. Each word rises out of its own clipping box,
 * so the heading reads as one sentence to assistive tech (aria-label) while
 * animating per word visually.
 */
export function SplitHeading({
  lines,
  as = "h2",
  className,
  delay = 0,
  immediate = false,
  stagger = 0.06,
  id,
}: SplitHeadingProps) {
  const Tag = motion[as];
  const normalised = lines.map((l) => (typeof l === "string" ? { text: l } : l));
  const label = normalised.map((l) => l.text).join(" ");

  const trigger = immediate
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.5 } };

  return (
    <Tag
      id={id}
      aria-label={label}
      className={className}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {normalised.map((line, li) => (
        <span key={li} aria-hidden className={cn("block", line.className)}>
          {line.text.split(" ").map((word, wi, arr) => {
            return (
              <Fragment key={`${li}-${wi}`}>
                <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  <motion.span
                    className={cn("inline-block will-change-transform", line.wordClassName)}
                    variants={{
                      hidden: { y: "110%", rotate: 4, opacity: 0 },
                      show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 1.05, ease: EASE } },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wi < arr.length - 1 ? " " : null}
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
