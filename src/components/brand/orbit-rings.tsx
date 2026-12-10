import { cn } from "@/lib/utils";

/**
 * Decorative concentric orbits inspired by the emblem's ring.
 * Pure SVG + CSS animation: no JS cost, and motion is disabled by the
 * global prefers-reduced-motion rule.
 */
export function OrbitRings({
  className,
  tone = "dark",
  spin = true,
}: {
  className?: string;
  tone?: "dark" | "light";
  spin?: boolean;
}) {
  const stroke = tone === "light" ? "rgb(248 250 253 / 0.14)" : "rgb(7 27 58 / 0.09)";
  const gold = "rgb(214 174 98 / 0.55)";
  return (
    <div aria-hidden className={cn("pointer-events-none select-none", className)}>
      <svg viewBox="0 0 800 800" className={cn("h-full w-full", spin && "animate-orbit-spin")}>
        <circle cx="400" cy="400" r="398" fill="none" stroke={stroke} />
        <circle cx="400" cy="400" r="300" fill="none" stroke={stroke} strokeDasharray="2 10" />
        <circle cx="400" cy="400" r="200" fill="none" stroke={stroke} />
        <circle cx="400" cy="2" r="5" fill={gold} />
        <circle cx="700" cy="400" r="3.5" fill="rgb(36 201 232 / 0.7)" />
      </svg>
    </div>
  );
}

/** A small four-point star, matching the sparkles in the logo. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("size-4", className)} fill="currentColor">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  );
}
