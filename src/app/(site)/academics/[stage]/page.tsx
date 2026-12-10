import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FeatureGrid, PendingNote, Section } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaLink } from "@/components/ui/cta";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import { getStage, stages } from "@/content/academics";

export function generateStaticParams() {
  return stages.map((s) => ({ stage: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/academics/[stage]">): Promise<Metadata> {
  const { stage: slug } = await params;
  const stage = getStage(slug);
  if (!stage) return {};
  return {
    title: `${stage.name} · Academics`,
    description: stage.intro,
    alternates: { canonical: `/academics/${stage.slug}` },
  };
}

export default async function StagePage({ params }: PageProps<"/academics/[stage]">) {
  const { stage: slug } = await params;
  const stage = getStage(slug);
  if (!stage) notFound();

  const index = stages.findIndex((s) => s.slug === stage.slug);
  const prev = stages[index - 1];
  const next = stages[index + 1];
  const titleId = `stage-${stage.slug}-title`;

  return (
    <>
      <PageHero
        id={titleId}
        eyebrow={`Stage ${stage.index} · ${stage.band}`}
        title={[stage.name]}
        goldLine={0}
        lede={stage.headline}
        crumbs={[{ label: "Academics", href: "/academics" }, { label: stage.name }]}
        image={stage.image}
        secondaryImage={stage.secondaryImage}
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <dt className="eyebrow text-haze">Grade band</dt>
            <dd className="mt-2 font-display text-lg font-semibold text-midnight">{stage.band}</dd>
          </div>
          <div>
            <dt className="eyebrow text-haze">Typical ages</dt>
            <dd className="mt-2 font-display text-lg font-semibold text-midnight">{stage.ages}</dd>
          </div>
        </dl>
      </PageHero>

      <Section labelledBy={`${titleId}-overview`}>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro id={`${titleId}-overview`} eyebrow="Overview" title={stage.intro} titleClassName="text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-[1.12] tracking-[-0.025em] max-w-[22ch]" />
          </div>
          <Reveal delay={0.1} className="space-y-6 text-[1.0625rem] leading-relaxed text-haze lg:col-span-6 lg:col-start-7">
            {stage.overview.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <ul className="flex flex-wrap gap-2 pt-2">
              {stage.focus.map((f) => (
                <li key={f} className="rounded-full bg-midnight px-4 py-1.5 text-sm text-ivory">
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="midnight" labelledBy={`${titleId}-pillars`}>
        <SectionIntro id={`${titleId}-pillars`} tone="light" eyebrow="What children learn" title="Learning focus areas." />
        <FeatureGrid items={stage.pillars} columns={4} tone="dark" className="mt-14" />
      </Section>

      <Section tone="ivory" labelledBy={`${titleId}-approach`}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="group lg:col-span-5">
            <MediaFrame image={stage.secondaryImage} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5] rounded-[2rem]" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionIntro id={`${titleId}-approach`} eyebrow="How we teach" title="Our approach at this stage." titleClassName="text-[clamp(2rem,1.2rem+2.4vw,3.4rem)] leading-[1.05]" />
            <RevealGroup as="ul" className="mt-10">
              {stage.approach.map((a) => (
                <RevealItem as="li" key={a.title} className="border-t border-midnight/10 py-6 last:border-b">
                  <h3 className="font-display text-lg font-semibold text-midnight">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-haze">{a.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
            <Reveal className="mt-8">
              <p className="font-display text-lg text-midnight">
                <span className="text-gold-deep">Looking ahead —</span> {stage.transition}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-10 rounded-[2rem] bg-midnight p-8 text-ivory sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-16">
          <div>
            <p className="eyebrow text-gold-soft">Admissions</p>
            <h2 className="mt-4 max-w-[22ch] text-title font-semibold">
              Interested in {stage.name} at Navira?
            </h2>
            <p className="mt-3 max-w-[50ch] text-ivory/70">
              Share a few details and our admissions team will guide you through the next steps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CtaLink href="/admissions" variant="gold" size="lg">
              Admission enquiry
            </CtaLink>
            <CtaLink href="/admissions/process" variant="outline-light" size="lg">
              Process
            </CtaLink>
          </div>
        </div>
        <Reveal className="mt-8">
          <PendingNote>Ages and grade bands are indicative and will follow the applicable board guidelines.</PendingNote>
        </Reveal>

        <nav aria-label="Other stages" className="mt-16 grid gap-4 border-t border-midnight/10 pt-10 sm:grid-cols-2">
          {prev ? (
            <Link href={`/academics/${prev.slug}`} className="group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-ivory">
              <ArrowLeft className="size-5 text-royal transition-transform group-hover:-translate-x-1" />
              <span>
                <span className="eyebrow block text-haze">Previous stage</span>
                <span className="mt-1 block font-display text-lg font-semibold text-midnight">{prev.name}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/academics/${next.slug}`}
              className="group flex items-center justify-end gap-4 rounded-2xl p-4 text-right transition-colors hover:bg-ivory"
            >
              <span>
                <span className="eyebrow block text-haze">Next stage</span>
                <span className="mt-1 block font-display text-lg font-semibold text-midnight">{next.name}</span>
              </span>
              <ArrowRight className="size-5 text-royal transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <Link
              href="/academics"
              className="group flex items-center justify-end gap-4 rounded-2xl p-4 text-right transition-colors hover:bg-ivory"
            >
              <span>
                <span className="eyebrow block text-haze">Back to</span>
                <span className="mt-1 block font-display text-lg font-semibold text-midnight">Academic overview</span>
              </span>
              <ArrowRight className="size-5 text-royal transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </nav>
      </Section>
    </>
  );
}
