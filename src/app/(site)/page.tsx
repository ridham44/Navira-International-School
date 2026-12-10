import type { Metadata } from "next";

import { AdmissionsSection } from "@/components/sections/home/admissions";
import { BeyondAcademics } from "@/components/sections/home/beyond";
import { CampusSection } from "@/components/sections/home/campus";
import { HomeHero } from "@/components/sections/home/hero";
import { LearningJourney } from "@/components/sections/home/learning-journey";
import { LifeAtNavira } from "@/components/sections/home/life";
import { NewsSection } from "@/components/sections/home/news";
import { Philosophy } from "@/components/sections/home/philosophy";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Where Curiosity Becomes a Journey` },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: site.name,
    description: site.description,
    url: site.url,
    slogan: site.tagline,
    ...(site.contact.address ? { address: site.contact.address } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeHero />
      <LearningJourney />
      <Philosophy />
      <CampusSection />
      <BeyondAcademics />
      <LifeAtNavira />
      <AdmissionsSection />
      <NewsSection />
    </>
  );
}
