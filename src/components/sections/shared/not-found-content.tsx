import { OrbitRings, Sparkle } from "@/components/brand/orbit-rings";
import { CtaLink } from "@/components/ui/cta";

export function NotFoundContent() {
  return (
    <section className="relative isolate flex min-h-[85svh] items-center overflow-hidden bg-ivory pt-[var(--header-total)]">
      <OrbitRings className="absolute top-1/2 left-1/2 -z-10 size-[56rem] -translate-x-1/2 -translate-y-1/2" />
      <div className="container-x py-24 text-center">
        <Sparkle className="mx-auto size-6 text-gold" />
        <p className="mt-8 font-display text-[clamp(5rem,16vw,11rem)] leading-none font-semibold tracking-[-0.06em] text-midnight/10">
          404
        </p>
        <h1 className="mt-2 text-headline font-semibold text-midnight">Lost in orbit.</h1>
        <p className="mx-auto mt-6 max-w-[44ch] text-lede text-haze">
          The page you are looking for has moved, or never existed. Let&apos;s bring you back to familiar ground.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <CtaLink href="/">Back to home</CtaLink>
          <CtaLink href="/contact" variant="outline">
            Contact us
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
