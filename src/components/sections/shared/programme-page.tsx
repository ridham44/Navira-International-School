import { Reveal } from "@/components/motion/reveal";
import { FeatureGrid, LinkCards, Section, SplitStory } from "@/components/sections/shared/blocks";
import { PageHero, type Crumb } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import type { MediaKey } from "@/lib/media";

export type ProgrammeConfig = {
  id: string;
  eyebrow: string;
  title: [string, string];
  lede: string;
  crumbs: Crumb[];
  hero: MediaKey;
  heroSecondary: MediaKey;
  story: { eyebrow: string; title: string; image: MediaKey; paragraphs: string[] };
  programmeTitle: string;
  programme: { title: string; body: string }[];
  gallery: [MediaKey, MediaKey, MediaKey];
  related: { label: string; href: string; body: string; image?: MediaKey }[];
};

/** Shared layout for Sports, Arts & Culture and Technology & Innovation. */
export function ProgrammePage({ config: c }: { config: ProgrammeConfig }) {
  return (
    <>
      <PageHero
        id={`${c.id}-title`}
        eyebrow={c.eyebrow}
        title={c.title}
        goldLine={1}
        lede={c.lede}
        crumbs={c.crumbs}
        image={c.hero}
        secondaryImage={c.heroSecondary}
      />

      <Section labelledBy={`${c.id}-story`}>
        <SplitStory id={`${c.id}-story`} eyebrow={c.story.eyebrow} title={c.story.title} image={c.story.image}>
          {c.story.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </SplitStory>
      </Section>

      <Section tone="ivory" labelledBy={`${c.id}-programme`}>
        <SectionIntro
          id={`${c.id}-programme`}
          eyebrow="The programme"
          title={c.programmeTitle}
          lede="Offerings by stage will be confirmed with the school calendar."
        />
        <FeatureGrid items={c.programme} className="mt-14" />
      </Section>

      <section aria-label="Gallery" className="bg-white py-20">
        <div className="container-x grid gap-5 md:grid-cols-12">
          <Reveal className="group md:col-span-5">
            <MediaFrame image={c.gallery[0]} sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/5] rounded-[2rem]" />
          </Reveal>
          <div className="grid gap-5 md:col-span-7">
            <Reveal delay={0.08} className="group">
              <MediaFrame image={c.gallery[1]} sizes="(min-width: 768px) 55vw, 100vw" className="aspect-[16/9] rounded-[2rem]" />
            </Reveal>
            <div className="grid grid-cols-[1fr_auto] items-end gap-5">
              <Reveal delay={0.16} className="group">
                <MediaFrame image={c.gallery[2]} sizes="(min-width: 768px) 35vw, 100vw" className="aspect-[16/10] rounded-[2rem]" />
              </Reveal>
              <Reveal delay={0.2} className="hidden pb-2 sm:block">
                <CtaLink href="/admissions">Join Navira</CtaLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Section tone="ivory">
        <LinkCards links={c.related} />
      </Section>
    </>
  );
}
