import { FileCheck2, Info, Mail, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FaqList } from "@/components/sections/shared/faq-list";
import { CtaLink } from "@/components/ui/cta";
import { SectionIntro } from "@/components/ui/section-intro";
import { orTBA, site } from "@/config/site";
import { admissionSteps, faqs, importantInfo, requiredDocuments } from "@/content/school";

export function AdmissionsSection() {
  return (
    <section id="admissions" aria-labelledby="admissions-title" className="section-y relative overflow-hidden bg-white">
      <div aria-hidden className="absolute top-40 -right-40 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(36_201_232/0.08),transparent_65%)]" />

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionIntro
            id="admissions-title"
          eyebrow={`Admissions${site.facts.academicYear ? ` · ${site.facts.academicYear}` : ""}`}
            title={["Your Child's Journey", "Begins Here."]}
            titleClassName="text-[clamp(2.25rem,1.3rem+2.6vw,3.9rem)] leading-[1.03] tracking-[-0.035em]"
            lede="A simple, personal admissions process. Tell us about your child, and our team will guide you through every step."
          />

          <RevealGroup as="ol" className="mt-12 space-y-0" stagger={0.1}>
            {admissionSteps.map((s, i) => (
              <RevealItem as="li" key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-4 pb-8 last:pb-0">
                {i < admissionSteps.length - 1 && (
                  <span aria-hidden className="absolute top-12 bottom-0 left-6 w-px bg-gradient-to-b from-gold/60 to-midnight/5" />
                )}
                <span className="grid size-12 place-items-center rounded-full border border-midnight/10 bg-ivory font-display text-sm font-semibold text-midnight">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-2.5">
                  <h3 className="font-display text-lg font-semibold text-midnight">{s.title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-haze">{s.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="rounded-2xl border border-midnight/8 bg-ivory p-6">
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-midnight">
                <FileCheck2 className="size-4 text-royal" /> Required documents
              </p>
              <ul className="mt-4 space-y-2 text-sm text-haze">
                {requiredDocuments.slice(0, 5).map((d) => (
                  <li key={d} className="flex gap-2">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-midnight/8 bg-ivory p-6">
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-midnight">
                <Info className="size-4 text-royal" /> Important information
              </p>
              <ul className="mt-4 space-y-2 text-sm text-haze">
                {importantInfo.slice(1).map((d) => (
                  <li key={d} className="flex gap-2">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="mt-8 flex flex-col gap-3 text-[0.95rem] text-haze">
            <p className="flex items-center gap-3">
              <Phone className="size-4 text-gold-deep" /> Admissions: {orTBA(site.contact.admissionsPhone)}
            </p>
            <p className="flex items-center gap-3">
              <Mail className="size-4 text-gold-deep" /> {orTBA(site.contact.admissionsEmail)}
            </p>
            <CtaLink href="/admissions/process" variant="ghost" size="bare" className="mt-2 w-fit">
              Full admission process
            </CtaLink>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal className="lg:sticky lg:top-28">
            <div className="relative rounded-[2rem] border border-midnight/8 bg-ivory p-6 shadow-[0_40px_80px_-50px_rgb(7_27_58/0.35)] sm:p-10 lg:p-12">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-midnight/8 pb-8">
                <div>
                  <p className="eyebrow text-gold-deep">Admission enquiry</p>
                  <h3 className="mt-3 text-title font-semibold text-midnight">Tell us about your child</h3>
                </div>
                <p className="text-sm text-haze">Takes about two minutes</p>
              </div>
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container-x mt-28 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionIntro eyebrow="FAQs" title="Questions parents ask." titleClassName="text-title" />
          <Reveal className="mt-8">
            <CtaLink href="/faqs" variant="outline">
              All FAQs
            </CtaLink>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-8">
          <FaqList items={faqs.slice(0, 5)} defaultOpen={0} />
        </Reveal>
      </div>
    </section>
  );
}
