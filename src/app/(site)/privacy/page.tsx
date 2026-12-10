import type { Metadata } from "next";
import Link from "next/link";

import { PendingNote, Section } from "@/components/sections/shared/blocks";
import { PageHero } from "@/components/sections/shared/page-hero";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Navira International School handles information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    h: "What we collect",
    p: "When you submit an admission enquiry or contact form, we collect the details you provide — such as your name, email address, phone number, your child's name and date of birth, the stage you are interested in and any message you include.",
  },
  {
    h: "Why we collect it",
    p: "We use this information only to respond to your enquiry, guide you through the admission process and share information you have asked for. We do not sell your information or use it for unrelated marketing.",
  },
  {
    h: "How it is stored",
    p: "Submissions are stored securely in the school's database with access limited to authorised admissions and administrative staff. We keep enquiry records only for as long as needed for the admission process and applicable legal requirements.",
  },
  {
    h: "Your choices",
    p: "You may ask us to access, correct or delete the information you have submitted by contacting the school office. We will respond in line with applicable Indian data protection law.",
  },
  {
    h: "Cookies & analytics",
    p: "This website uses only the cookies required for it to function. If analytics or error monitoring are enabled, they are configured to collect the minimum technical information needed to keep the site reliable.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        id="privacy-title"
        eyebrow="Privacy Notice"
        title={["Your information,", "handled with care."]}
        goldLine={1}
        lede="A plain-language summary of how we use the information you share through this website."
        crumbs={[{ label: "Privacy Notice" }]}
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <PendingNote>
            This notice is a draft for the concept website and should be reviewed by the school before launch.
          </PendingNote>
          <div className="mt-12 space-y-12">
            {sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-2xl font-semibold text-midnight">{s.h}</h2>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-haze">{s.p}</p>
              </section>
            ))}
            <section>
              <h2 className="text-2xl font-semibold text-midnight">Contact</h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-haze">
                For privacy questions, contact {site.name}
                {site.contact.email ? (
                  <>
                    {" "}at{" "}
                    <a href={`mailto:${site.contact.email}`} className="link-underline text-royal">
                      {site.contact.email}
                    </a>
                  </>
                ) : (
                  <>
                    {" "}through our{" "}
                    <Link href="/contact" className="link-underline text-royal">
                      contact page
                    </Link>
                  </>
                )}
                .
              </p>
            </section>
          </div>
        </div>
      </Section>
    </>
  );
}
