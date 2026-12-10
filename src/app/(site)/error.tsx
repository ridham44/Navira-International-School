"use client";

import * as Sentry from "@sentry/nextjs";
import { RotateCcw } from "lucide-react";
import { useEffect } from "react";

import { CtaButton, CtaLink } from "@/components/ui/cta";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <section className="flex min-h-[70svh] items-center bg-ivory pt-[var(--header-total)]">
      <div className="container-x py-24 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-midnight text-gold">
          <RotateCcw className="size-6" />
        </span>
        <h1 className="mt-8 text-headline font-semibold text-midnight">Something went off course.</h1>
        <p className="mx-auto mt-6 max-w-[44ch] text-lede text-haze">
          An unexpected error occurred. Please try again — if it keeps happening, let us know.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <CtaButton type="button" onClick={reset}>
            Try again
          </CtaButton>
          <CtaLink href="/" variant="outline">
            Back to home
          </CtaLink>
        </div>
        {error.digest && <p className="mt-8 font-mono text-xs text-haze">Reference: {error.digest}</p>}
      </div>
    </section>
  );
}
