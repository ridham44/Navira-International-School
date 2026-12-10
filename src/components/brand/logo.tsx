import Image from "next/image";
import Link from "next/link";

import emblemLight from "@/assets/brand/navira-emblem-light.png";
import emblem from "@/assets/brand/navira-emblem.png";
import { cn } from "@/lib/utils";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
  compact?: boolean;
  onNavigate?: () => void;
};

/**
 * Lock-up of the official Navira emblem (cut from the supplied logo artwork)
 * with a live-text wordmark, so it stays crisp at every size.
 */
export function Logo({ tone = "dark", className, priority, compact, onNavigate }: LogoProps) {
  const light = tone === "light";
  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      aria-label="Navira International School — home"
      className={cn("group inline-flex shrink-0 items-center gap-3 whitespace-nowrap", className)}
    >
      <Image
        src={light ? emblemLight : emblem}
        alt=""
        priority={priority}
        sizes="72px"
        className="h-11 w-auto transition-transform duration-700 ease-[var(--ease-orbit)] group-hover:-rotate-3 group-hover:scale-[1.04] md:h-12"
      />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.32rem] font-semibold tracking-[0.18em]",
              light ? "text-ivory" : "text-midnight",
            )}
          >
            NAVIRA
          </span>
          <span
            className={cn(
              "mt-1 font-display text-[0.56rem] font-medium tracking-[0.34em]",
              light ? "text-gold-soft" : "text-gold-deep",
            )}
          >
            INTERNATIONAL SCHOOL
          </span>
        </span>
      )}
    </Link>
  );
}
