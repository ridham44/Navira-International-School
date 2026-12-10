import { Bus, Check, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { CtaLink } from "@/components/ui/cta";
import { MediaFrame } from "@/components/ui/media-frame";
import { SectionIntro } from "@/components/ui/section-intro";
import { facilities, type Facility } from "@/content/school";
import { cn } from "@/lib/utils";

const bySlug = Object.fromEntries(facilities.map((f) => [f.slug, f])) as Record<string, Facility>;

function Caption({ f, index }: { f: Facility; index: string }) {
  return (
    <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-5">
      <span className="pt-1 font-display text-xs font-semibold text-gold-deep tabular-nums">{index}</span>
      <div>
        <h3 className="text-xl font-semibold text-midnight">{f.title}</h3>
        <p className="mt-1.5 max-w-[42ch] text-[0.95rem] leading-relaxed text-haze">{f.summary}</p>
      </div>
    </div>
  );
}

function Tile({
  slug,
  index,
  aspect,
  sizes,
  className,
  delay = 0,
}: {
  slug: string;
  index: string;
  aspect: string;
  sizes: string;
  className?: string;
  delay?: number;
}) {
  const f = bySlug[slug];
  return (
    <Reveal delay={delay} className={cn("group", className)}>
      <figure>
        <MediaFrame image={f.image!} sizes={sizes} className={aspect} />
        <figcaption>
          <Caption f={f} index={index} />
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function CampusSection() {
  const safety = bySlug.safety;
  const transport = bySlug.transport;
  return (
    <section aria-labelledby="campus-title" className="section-y relative bg-ivory">
      <div className="container-x">
        <SectionIntro
          id="campus-title"
          eyebrow="Campus & facilities"
          title="Spaces designed for how children actually learn."
          lede="Every room, field and studio is planned around light, safety and purpose — so that learning can happen anywhere."
          aside={<CtaLink href="/campus">Explore the campus</CtaLink>}
        />

        <div className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-12">
          <Tile slug="classrooms" index="01" aspect="aspect-[4/3]" sizes="(min-width: 768px) 58vw, 100vw" className="md:col-span-7" />
          <Tile
            slug="science-labs"
            index="02"
            aspect="aspect-[4/5]"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="md:col-span-5 md:mt-20"
            delay={0.1}
          />
          <Tile slug="library" index="03" aspect="aspect-[4/5]" sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5" />
          <Tile
            slug="computer-labs"
            index="04"
            aspect="aspect-[16/11]"
            sizes="(min-width: 768px) 58vw, 100vw"
            className="md:col-span-7 md:mt-24"
            delay={0.1}
          />
          <Tile slug="sports" index="05" aspect="aspect-square" sizes="(min-width: 768px) 32vw, 100vw" className="md:col-span-4" />
          <Tile
            slug="creative-spaces"
            index="06"
            aspect="aspect-square"
            sizes="(min-width: 768px) 32vw, 100vw"
            className="md:col-span-4 md:mt-16"
            delay={0.08}
          />
          <Tile
            slug="transport"
            index="07"
            aspect="aspect-square"
            sizes="(min-width: 768px) 32vw, 100vw"
            className="md:col-span-4 md:mt-32"
            delay={0.16}
          />
        </div>

        {/* Safety band */}
        <Reveal className="mt-24">
          <div className="group relative grid overflow-hidden rounded-[2rem] bg-midnight text-ivory md:grid-cols-12">
            <MediaFrame
              image={safety.image!}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[16/10] rounded-none md:col-span-5 md:aspect-auto md:min-h-[26rem]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-midnight/60 max-md:bg-gradient-to-t" />
            </MediaFrame>
            <div className="relative p-8 sm:p-12 md:col-span-7 lg:p-16">
              <span className="grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold">
                <ShieldCheck className="size-7" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 text-title font-semibold">
                08 · {safety.title}. <span className="text-ivory/60">Non-negotiable, by design.</span>
              </h3>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-ivory/70">{safety.summary}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[...safety.details, ...transport.details.slice(1, 2)].map((d) => (
                  <li key={d} className="flex items-start gap-3 text-[0.95rem] text-ivory/85">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
              <p className="mt-8 flex items-center gap-2 text-sm text-ivory/50">
                <Bus className="size-4 text-gold" /> Transport routes will be published with the transport policy.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
