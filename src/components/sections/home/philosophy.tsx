import { Flower2, GraduationCap, Lightbulb, Rocket } from "lucide-react";
import Image from "next/image";

import { OrbitRings, Sparkle } from "@/components/brand/orbit-rings";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { Eyebrow } from "@/components/ui/section-intro";
import { site } from "@/config/site";
import { pillars } from "@/content/school";
import { media } from "@/lib/media";

const icons = {
  academic: GraduationCap,
  creative: Lightbulb,
  values: Flower2,
  future: Rocket,
} as const;

export function Philosophy() {
  return (
    <section
      aria-labelledby="philosophy-title"
      className="starfield section-y relative isolate overflow-hidden bg-midnight text-ivory"
    >
      <OrbitRings tone="light" className="absolute top-1/2 -left-[28rem] -z-10 size-[60rem] -translate-y-1/2 opacity-60" />
      <div aria-hidden className="absolute -top-32 right-0 -z-10 size-[40rem] rounded-full bg-royal/30 blur-[160px]" />

      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Sticky narrative */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal y={12}>
              <Eyebrow tone="light">Our philosophy</Eyebrow>
            </Reveal>
            <SplitHeading
              id="philosophy-title"
              lines={["Education Beyond", { text: "the Classroom.", wordClassName: "text-gold-gradient" }]}
              className="mt-6 text-headline font-semibold text-ivory"
            />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-[44ch] text-lede text-ivory/70">
                We believe great schools develop the whole person. Four pillars shape every lesson, every space and
                every conversation at Navira.
              </p>
            </Reveal>

            <Reveal delay={0.25} className="mt-12">
              <figure className="relative flex items-center gap-5">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/40 ring-offset-4 ring-offset-midnight">
                  <Image
                    src={media.uniformGirl.src}
                    alt={media.uniformGirl.alt}
                    fill
                    sizes="96px"
                    className="object-cover"
                    style={{ objectPosition: media.uniformGirl.focus }}
                  />
                </div>
                <blockquote>
                  <p lang="sa" className="font-sanskrit text-2xl text-gold-soft">
                    {site.motto.devanagari}
                  </p>
                  <figcaption className="mt-1 text-sm text-ivory/60">
                    <span className="italic">{site.motto.transliteration}</span> — {site.motto.meaning}
                  </figcaption>
                </blockquote>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Pillars */}
        <RevealGroup as="ol" className="lg:col-span-7" stagger={0.12}>
          {pillars.map((p) => {
            const Icon = icons[p.key];
            return (
              <RevealItem
                as="li"
                key={p.key}
                className="group relative border-t border-white/10 py-10 last:border-b first:pt-0 first:border-t-0 lg:py-12"
              >
                <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
                  <div className="flex items-center gap-4 sm:flex-col sm:items-start">
                    <span className="font-display text-sm font-semibold text-gold tabular-nums">{p.number}</span>
                    <span className="grid size-14 place-items-center rounded-2xl border border-white/12 bg-white/[0.04] text-gold-soft transition-all duration-500 group-hover:border-cyan/50 group-hover:bg-cyan/10 group-hover:text-cyan">
                      <Icon className="size-6" strokeWidth={1.5} />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-title font-semibold text-ivory">{p.title}</h3>
                    <p className="mt-2 font-display text-[1.05rem] text-gold-soft/90">{p.short}</p>
                    <p className="mt-4 max-w-[52ch] leading-relaxed text-ivory/65">{p.body}</p>
                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-sm text-ivory/80">
                          <Sparkle className="size-2.5 text-cyan" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
