"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { OrbitRings, Sparkle } from "@/components/brand/orbit-rings";
import { SplitHeading } from "@/components/motion/split-heading";
import { CtaLink } from "@/components/ui/cta";
import { site } from "@/config/site";
import { media } from "@/lib/media";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, MotionPathPlugin, ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;

/* Ellipse geometry shared by the back and front orbit layers. */
const CX = 500;
const CY = 260;
const RX = 470;
const RY = 132;
const TILT = -14;
const ORBIT_PATH = `M ${CX - RX},${CY} a ${RX},${RY} 0 1,0 ${RX * 2},0 a ${RX},${RY} 0 1,0 ${-RX * 2},0`;

function OrbitLayer({ layer }: { layer: "back" | "front" }) {
  const front = layer === "front";
  const id = `hero-orbit-${layer}`;
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 520"
      className={`pointer-events-none absolute top-[44%] left-1/2 w-[150%] -translate-x-1/2 -translate-y-1/2 overflow-visible ${
        front ? "z-20" : "z-0"
      }`}
    >
      <defs>
        <linearGradient id={`${id}-stroke`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#1769D2" stopOpacity="0.15" />
          <stop offset="0.35" stopColor="#1769D2" stopOpacity="0.9" />
          <stop offset="0.7" stopColor="#D6AE62" stopOpacity="1" />
          <stop offset="1" stopColor="#D6AE62" stopOpacity="0.2" />
        </linearGradient>
        <radialGradient id={`${id}-planet`} cx="35%" cy="35%" r="70%">
          <stop offset="0" stopColor="#8BE6F7" />
          <stop offset="0.45" stopColor="#1769D2" />
          <stop offset="1" stopColor="#071B3A" />
        </radialGradient>
        {front && (
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse">
            {/* Only the near (lower) half of the orbit passes in front of the photo */}
            <rect x="-200" y={CY} width="1400" height="600" fill="white" />
          </mask>
        )}
      </defs>
      <g transform={`rotate(${TILT} ${CX} ${CY})`} mask={front ? `url(#${id}-mask)` : undefined}>
        <path
          id={`${id}-path`}
          data-orbit-path
          d={ORBIT_PATH}
          fill="none"
          stroke={`url(#${id}-stroke)`}
          strokeWidth={front ? 2.4 : 1.4}
          strokeLinecap="round"
          opacity={front ? 1 : 0.55}
        />
        <g data-orbit-planet>
          <circle r="22" fill="#24C9E8" opacity="0.18" />
          <circle r="11" fill={`url(#${id}-planet)`} />
          <circle r="3" cx="-3" cy="-3" fill="white" opacity="0.8" />
        </g>
      </g>
    </svg>
  );
}

export function HomeHero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { motion: canAnimate } = ctx.conditions as { motion: boolean };
          const paths = gsap.utils.toArray<SVGPathElement>("[data-orbit-path]");
          const planets = gsap.utils.toArray<SVGGElement>("[data-orbit-planet]");

          // Park each planet at the start of its orbit.
          planets.forEach((planet, i) => {
            gsap.set(planet, {
              motionPath: { path: paths[i], align: paths[i], alignOrigin: [0.5, 0.5], start: 0.18, end: 0.18 },
            });
          });

          if (!canAnimate) return;

          const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
          tl.from("[data-hero-portal]", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 32px 32px)", duration: 1.6 }, 0.1)
            .from("[data-hero-photo]", { scale: 1.25, duration: 2.2 }, 0.1)
            .from(paths, { drawSVG: "0%", duration: 2.2, ease: "power3.inOut", stagger: 0.05 }, 0.5)
            .from(planets, { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.8 }, 1.6)
            .from("[data-hero-moon]", { scale: 0.6, opacity: 0, duration: 1.2 }, 1.1)
            .from("[data-hero-chip]", { y: 20, opacity: 0, duration: 1 }, 1.4);

          // Continuous, slow orbit — both layers move in lockstep.
          planets.forEach((planet, i) => {
            gsap.to(planet, {
              motionPath: { path: paths[i], align: paths[i], alignOrigin: [0.5, 0.5], start: 0.18, end: 1.18 },
              duration: 18,
              ease: "none",
              repeat: -1,
              delay: 2,
            });
          });

          // Gentle depth on scroll.
          gsap.to("[data-hero-photo]", {
            yPercent: 10,
            ease: "none",
            scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
          });
          gsap.to("[data-hero-copy]", {
            yPercent: -12,
            opacity: 0.2,
            ease: "none",
            scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true },
          });
        },
      );
      return () => mm.revert();
    },
    { scope },
  );

  const photo = media.heroMain;
  const moon = media.heroMoon;

  return (
    <section
      ref={scope}
      aria-labelledby="home-hero-title"
      className="relative isolate overflow-hidden bg-ivory pt-[calc(var(--header-total)+1.5rem)] lg:min-h-[100svh]"
    >
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] size-[52rem] rounded-full bg-[radial-gradient(circle,rgb(36_201_232/0.14),transparent_62%)]" />
        <div className="absolute bottom-[-30%] left-[-15%] size-[46rem] rounded-full bg-[radial-gradient(circle,rgb(214_174_98/0.16),transparent_60%)]" />
        <OrbitRings className="absolute top-1/2 right-[-18rem] size-[64rem] -translate-y-1/2 opacity-80 max-lg:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ivory" />
      </div>

      <div className="container-x grid items-center gap-y-14 pb-20 lg:min-h-[calc(100svh-var(--header-total)-1.5rem)] lg:grid-cols-12 lg:gap-x-8 lg:pb-28">
        {/* Copy */}
        <div data-hero-copy className="relative z-10 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span lang="sa" className="font-sanskrit text-lg font-medium text-gold-deep">
              {site.motto.devanagari}
            </span>
            <span aria-hidden className="h-px w-10 bg-gold/60" />
            <span className="eyebrow text-haze">{site.tagline}</span>
          </motion.div>

          <SplitHeading
            as="h1"
            id="home-hero-title"
            immediate
            delay={0.25}
            stagger={0.07}
            className="mt-8 text-[clamp(2.6rem,0.9rem+5vw,6.1rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-midnight"
            lines={[
              { text: "Where Curiosity" },
              { text: "Becomes a" },
              { text: "Journey.", wordClassName: "text-gold-gradient pr-[0.06em]" },
            ]}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.95 }}
            className="mt-8 max-w-[34ch] text-lede text-haze sm:max-w-[42ch]"
          >
            Nurturing young minds through knowledge, creativity, values and limitless possibilities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.1 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <CtaLink href="/about" size="lg">
              Explore Navira
            </CtaLink>
            <CtaLink href="/admissions" variant="outline" size="lg">
              Discover Admissions
            </CtaLink>
          </motion.div>
        </div>

        {/* Art-directed portal */}
        <div className="relative mx-auto w-full max-w-[30rem] lg:col-span-5 lg:max-w-none">
          <div className="relative mx-auto aspect-[4/5] w-[82%] sm:w-[70%] lg:w-[86%]">
            <OrbitLayer layer="back" />

            <div
              data-hero-portal
              className="absolute inset-0 z-10 overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-mist shadow-[0_50px_100px_-40px_rgb(7_27_58/0.55)]"
            >
              <div data-hero-photo className="absolute -inset-y-[8%] inset-x-0">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 34vw, 80vw"
                  className="object-cover"
                  style={{ objectPosition: photo.focus }}
                />
              </div>
              {/* Overlays: tonal grade, depth gradient, inner hairline */}
              <div className="absolute inset-0 bg-gradient-to-b from-royal/10 via-transparent to-midnight/70 mix-blend-multiply" />
              <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,transparent_55%,rgb(7_27_58/0.35))]" />
              <div className="absolute inset-3 rounded-t-[999px] rounded-b-[1.5rem] border border-white/35" />
              <p className="absolute inset-x-0 bottom-6 hidden text-center font-display text-[0.8rem] tracking-wide text-ivory/85 sm:block">
                Every question is a beginning.
              </p>
            </div>

            <OrbitLayer layer="front" />

            {/* Moon: a second, smaller frame orbiting the portal */}
            <div
              data-hero-moon
              className="absolute -bottom-6 -left-[14%] z-30 aspect-square w-[38%] overflow-hidden rounded-full border-[6px] border-ivory shadow-[0_30px_60px_-25px_rgb(7_27_58/0.6)]"
            >
              <Image src={moon.src} alt={moon.alt} fill sizes="200px" className="object-cover" style={{ objectPosition: moon.focus }} />
            </div>

            <div
              data-hero-chip
              className="absolute top-[58%] -right-[8%] z-30 lg:top-[18%] flex items-center gap-3 rounded-2xl border border-white/60 bg-white/70 px-4 py-3 shadow-[0_20px_50px_-25px_rgb(7_27_58/0.5)] backdrop-blur-md sm:-right-[14%]"
            >
              <span className="grid size-9 place-items-center rounded-full bg-midnight text-gold">
                <Sparkle className="size-3.5" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[0.8rem] font-semibold text-midnight">Early Years → Grade 12</span>
                <span className="block text-[0.72rem] text-haze">Six stages, one journey</span>
              </span>
            </div>

            <Sparkle className="absolute -top-8 left-1/2 z-30 size-6 -translate-x-1/2 animate-twinkle text-gold" />
            <Sparkle className="absolute top-[30%] -left-[12%] z-30 size-3 animate-twinkle text-royal [animation-delay:1.2s]" />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="container-x absolute inset-x-0 bottom-8 hidden items-center justify-between lg:flex">
        <a href="#journey" className="group flex items-center gap-4 text-haze transition-colors hover:text-midnight">
          <span className="relative h-12 w-px overflow-hidden bg-midnight/15">
            <span className="absolute inset-x-0 top-0 h-1/3 animate-scroll-cue bg-gold" />
          </span>
          <span className="eyebrow">Scroll to explore</span>
        </a>
        <p className="eyebrow text-haze">Early Years · Primary · Middle · Secondary · Higher Secondary</p>
      </div>
    </section>
  );
}
