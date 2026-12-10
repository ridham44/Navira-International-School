import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { OrbitRings, Sparkle } from "@/components/brand/orbit-rings";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { Eyebrow } from "@/components/ui/section-intro";
import { media, type MediaKey } from "@/lib/media";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-haze">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="link-underline hover:text-midnight">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-midnight">
                {c.label}
              </span>
            )}
            {i < all.length - 1 && <ChevronRight aria-hidden className="size-3.5 opacity-50" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string | string[];
  /** Index (0-based) of the title line to render in gold. */
  goldLine?: number;
  lede?: ReactNode;
  crumbs: Crumb[];
  image?: MediaKey;
  secondaryImage?: MediaKey;
  children?: ReactNode;
  id: string;
};

/**
 * Inner-page hero. With an image it echoes the homepage portal (arched frame
 * crossed by an orbit); without one it becomes an editorial title block.
 */
export function PageHero({ eyebrow, title, goldLine, lede, crumbs, image, secondaryImage, children, id }: PageHeroProps) {
  const lines = (Array.isArray(title) ? title : [title]).map((t, i) =>
    i === goldLine ? { text: t, wordClassName: "text-gold-gradient pr-[0.04em]" } : { text: t },
  );

  return (
    <section
      aria-labelledby={id}
      className="relative isolate overflow-hidden bg-ivory pt-[calc(var(--header-total)+2.5rem)] pb-20 lg:pb-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-56 right-[-12%] size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(36_201_232/0.12),transparent_62%)]" />
        <div className="absolute bottom-[-40%] left-[-12%] size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(214_174_98/0.14),transparent_60%)]" />
        <OrbitRings className="absolute top-1/2 right-[-22rem] size-[56rem] -translate-y-1/2 opacity-70" />
      </div>

      <div className={cn("container-x grid items-end gap-14", image && "lg:grid-cols-12 lg:gap-10")}>
        <div className={cn(image ? "lg:col-span-7" : "max-w-5xl")}>
          <Reveal y={10}>
            <Breadcrumbs items={crumbs} />
          </Reveal>
          <Reveal y={10} delay={0.05} className="mt-10">
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading
            as="h1"
            id={id}
            immediate
            delay={0.1}
            lines={lines}
            className="mt-6 max-w-[16ch] text-[clamp(2.6rem,1.2rem+4.4vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.042em] text-midnight"
          />
          {lede && (
            <Reveal delay={0.3}>
              <div className="mt-8 max-w-[56ch] text-lede text-haze">{lede}</div>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.4} className="mt-10">
              {children}
            </Reveal>
          )}
        </div>

        {image && (
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="relative mx-auto aspect-[4/5] w-[84%]">
              <div className="absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-[1.75rem] bg-mist shadow-[0_40px_90px_-40px_rgb(7_27_58/0.5)]">
                <Image
                  src={media[image].src}
                  alt={media[image].alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 34vw, 80vw"
                  className="object-cover"
                  style={{ objectPosition: media[image].focus }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-royal/10 via-transparent to-midnight/45 mix-blend-multiply" />
                <div className="absolute inset-3 rounded-t-[999px] rounded-b-[1.25rem] border border-white/35" />
              </div>
              <svg
                aria-hidden
                viewBox="0 0 400 200"
                className="pointer-events-none absolute top-[46%] left-1/2 w-[140%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
              >
                <ellipse
                  cx="200"
                  cy="100"
                  rx="190"
                  ry="54"
                  transform="rotate(-14 200 100)"
                  fill="none"
                  stroke={`url(#${id}-orbit)`}
                  strokeWidth="1.6"
                />
                <defs>
                  <linearGradient id={`${id}-orbit`} x1="0" x2="1">
                    <stop offset="0" stopColor="#1769D2" stopOpacity="0.2" />
                    <stop offset="0.5" stopColor="#1769D2" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#D6AE62" />
                  </linearGradient>
                </defs>
              </svg>
              {secondaryImage && (
                <div className="absolute -bottom-6 -left-[12%] aspect-square w-[36%] overflow-hidden rounded-full border-[6px] border-ivory shadow-[0_24px_50px_-20px_rgb(7_27_58/0.55)]">
                  <Image
                    src={media[secondaryImage].src}
                    alt={media[secondaryImage].alt}
                    fill
                    sizes="180px"
                    className="object-cover"
                    style={{ objectPosition: media[secondaryImage].focus }}
                  />
                </div>
              )}
              <Sparkle className="absolute -top-7 left-1/2 size-5 -translate-x-1/2 animate-twinkle text-gold" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
