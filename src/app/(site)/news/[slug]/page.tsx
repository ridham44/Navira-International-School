import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/motion/reveal";
import { PendingNote, Section } from "@/components/sections/shared/blocks";
import { NewsCard, NewsMeta } from "@/components/sections/shared/news-card";
import { Breadcrumbs } from "@/components/sections/shared/page-hero";
import { MediaFrame } from "@/components/ui/media-frame";
import { Eyebrow } from "@/components/ui/section-intro";
import { getNews, news } from "@/content/school";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getNews(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: { type: "article", title: item.title, description: item.excerpt },
  };
}

export default async function NewsArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const item = getNews(slug);
  if (!item) notFound();
  const more = news.filter((n) => n.slug !== item.slug).slice(0, 3);

  return (
    <>
      <article aria-labelledby={`article-${item.slug}`} className="bg-ivory pt-[calc(var(--header-total)+2.5rem)] pb-20">
        <div className="container-x max-w-4xl">
          <Reveal y={10}>
            <Breadcrumbs items={[{ label: "News & Updates", href: "/news" }, { label: item.title }]} />
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <NewsMeta item={item} />
          </Reveal>
          <Reveal delay={0.1}>
            <h1
              id={`article-${item.slug}`}
              className="mt-6 text-[clamp(2.2rem,1.3rem+3vw,4rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-midnight"
            >
              {item.title}
            </h1>
            <p className="mt-6 text-lede text-haze">{item.excerpt}</p>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="container-x mt-14 max-w-6xl">
          <MediaFrame image={item.image} sizes="(min-width: 1152px) 1100px, 100vw" priority className="aspect-[16/8] rounded-[2rem]" zoom={false} />
        </Reveal>
        <div className="container-x mt-14 max-w-3xl">
          <Reveal className="space-y-6 text-[1.125rem] leading-[1.8] text-ink/85">
            {item.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>
          {item.sample && (
            <PendingNote className="mt-12">
              This is a sample {item.category.toLowerCase()} written to illustrate the journal. It will be replaced with
              the school&apos;s own news.
            </PendingNote>
          )}
          <Link href="/news" className="group mt-12 inline-flex items-center gap-2 font-display font-medium text-royal">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            <span className="link-underline">All news & updates</span>
          </Link>
        </div>
      </article>

      <Section>
        <Eyebrow>More from the journal</Eyebrow>
        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((n) => (
            <li key={n.slug}>
              <NewsCard item={n} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
