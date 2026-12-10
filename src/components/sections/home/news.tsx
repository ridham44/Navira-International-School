import { Reveal } from "@/components/motion/reveal";
import { NewsCardFeatured, NewsCardRow } from "@/components/sections/shared/news-card";
import { CtaLink } from "@/components/ui/cta";
import { SectionIntro } from "@/components/ui/section-intro";
import { news } from "@/content/school";

export function NewsSection() {
  const [featured, ...rest] = news;
  return (
    <section aria-labelledby="news-title" className="section-y bg-ivory">
      <div className="container-x">
        <SectionIntro
          id="news-title"
          eyebrow="News & updates"
          title="From the Navira journal."
          lede="Announcements, events, achievements and ideas about learning."
          aside={<CtaLink href="/news" variant="outline">All news</CtaLink>}
        />
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <NewsCardFeatured item={featured} />
          </Reveal>
          <Reveal delay={0.1} className="divide-y divide-midnight/8 border-y border-midnight/8 lg:col-span-5">
            {rest.slice(0, 3).map((n) => (
              <NewsCardRow key={n.slug} item={n} />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
