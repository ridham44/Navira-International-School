import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { PendingNote, Section } from "@/components/sections/shared/blocks";
import { NewsCardFeatured } from "@/components/sections/shared/news-card";
import { NewsList } from "@/components/sections/shared/news-list";
import { PageHero } from "@/components/sections/shared/page-hero";
import { news } from "@/content/school";

export const metadata: Metadata = {
  title: "News & Announcements",
  description: "Announcements, events, achievements and educational articles from Navira International School.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        id="news-page-title"
        eyebrow="News & Updates"
        title={["The Navira", "journal."]}
        goldLine={1}
        lede="Announcements, events, achievements and ideas about learning — from our community to yours."
        crumbs={[{ label: "News & Updates" }]}
      />
      <Section>
        <Reveal>
          <NewsCardFeatured item={news[0]} />
        </Reveal>
        <Reveal className="mt-8">
          <PendingNote>
            Items marked “Sample” are illustrative and will be replaced with the school&apos;s real announcements.
          </PendingNote>
        </Reveal>
        <div className="mt-20">
          <NewsList />
        </div>
      </Section>
    </>
  );
}
