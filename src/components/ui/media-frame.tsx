import Image from "next/image";

import { media, type MediaKey } from "@/lib/media";
import { cn } from "@/lib/utils";

type MediaFrameProps = {
  image: MediaKey;
  className?: string;
  imgClassName?: string;
  sizes: string;
  priority?: boolean;
  /** Adds the shared hover-zoom; requires a `group` ancestor. */
  zoom?: boolean;
  overlay?: "none" | "bottom" | "full";
  children?: React.ReactNode;
};

/** Consistent rounded image frame with optional tonal overlay and hover zoom. */
export function MediaFrame({
  image,
  className,
  imgClassName,
  sizes,
  priority,
  zoom = true,
  overlay = "none",
  children,
}: MediaFrameProps) {
  const m = media[image];
  return (
    <div className={cn("relative overflow-hidden rounded-[1.75rem] bg-mist", className)}>
      <Image
        src={m.src}
        alt={m.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          "object-cover",
          zoom && "transition-transform duration-[1.4s] ease-[var(--ease-orbit)] group-hover:scale-[1.06]",
          imgClassName,
        )}
        style={{ objectPosition: m.focus }}
      />
      {overlay === "bottom" && (
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/15 to-transparent" />
      )}
      {overlay === "full" && <div className="absolute inset-0 bg-midnight/45" />}
      {children}
    </div>
  );
}
