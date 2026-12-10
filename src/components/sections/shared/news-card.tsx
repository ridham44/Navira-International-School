import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { MediaFrame } from "@/components/ui/media-frame";
import type { NewsItem } from "@/content/school";
import { cn } from "@/lib/utils";

export function SampleBadge({ className }: { className?: string }) {
  return (
    <span
      title="Illustrative content — to be replaced with the school's real news"
      className={cn(
        "rounded-full border border-dashed border-gold-deep/50 px-2 py-0.5 text-[0.6875rem] font-medium tracking-wide text-gold-deep uppercase",
        className,
      )}
    >
      Sample
    </span>
  );
}

export function NewsMeta({ item, light }: { item: NewsItem; light?: boolean }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-3 text-[0.8125rem]", light ? "text-ivory/70" : "text-haze")}>
      <span className={cn("font-display font-semibold", light ? "text-gold-soft" : "text-royal")}>{item.category}</span>
      <span aria-hidden className="size-1 rounded-full bg-current opacity-40" />
      <span>{item.dateLabel}</span>
      {item.sample && <SampleBadge className={light ? "border-gold-soft/50 text-gold-soft" : undefined} />}
    </p>
  );
}

export function NewsCardFeatured({ item }: { item: NewsItem }) {
  return (
    <Link href={`/news/${item.slug}`} className="group block">
      <article>
        <MediaFrame image={item.image} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[16/10]" overlay="bottom">
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <NewsMeta item={item} light />
            <h3 className="mt-4 max-w-[24ch] text-title font-semibold text-ivory">{item.title}</h3>
            <p className="mt-3 hidden max-w-[56ch] text-ivory/75 sm:block">{item.excerpt}</p>
          </div>
        </MediaFrame>
      </article>
    </Link>
  );
}

export function NewsCardRow({ item }: { item: NewsItem }) {
  return (
    <Link href={`/news/${item.slug}`} className="group grid grid-cols-[7rem_1fr] gap-5 py-6 sm:grid-cols-[9rem_1fr]">
      <MediaFrame image={item.image} sizes="9rem" className="aspect-square rounded-2xl" />
      <article className="flex flex-col justify-center">
        <NewsMeta item={item} />
        <h3 className="mt-2 font-display text-lg leading-snug font-semibold text-midnight transition-colors group-hover:text-royal">
          {item.title}
        </h3>
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-royal opacity-0 transition-opacity group-hover:opacity-100">
          Read more <ArrowUpRight className="size-3.5" />
        </span>
      </article>
    </Link>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <Link href={`/news/${item.slug}`} className="group block h-full">
      <article className="flex h-full flex-col">
        <MediaFrame image={item.image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
        <div className="mt-5 flex flex-1 flex-col">
          <NewsMeta item={item} />
          <h3 className="mt-3 font-display text-xl leading-snug font-semibold text-midnight transition-colors group-hover:text-royal">
            {item.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-[0.95rem] leading-relaxed text-haze">{item.excerpt}</p>
        </div>
      </article>
    </Link>
  );
}
