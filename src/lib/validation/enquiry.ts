import { z } from "zod";

import { stages } from "@/content/academics";

export const stageOptions = stages.map((s) => ({ value: s.slug, label: s.name, band: s.band }));
const stageSlugs = stages.map((s) => s.slug) as [string, ...string[]];

export const academicYearOptions = ["2026–27", "2027–28", "2028–29"] as const;

function ageInYears(iso: string) {
  const dob = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return NaN;
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const m = now.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age -= 1;
  return age;
}

/** Shared by the enquiry form (client) and the API route (server). */
export const enquirySchema = z.object({
  parentName: z.string().trim().min(2, "Please enter your full name.").max(80, "Please keep this under 80 characters."),
  email: z.email("Please enter a valid email address.").trim().max(120),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => /^\+?\d{10,15}$/.test(v), "Please enter a valid phone number, including country code if outside India."),
  childName: z.string().trim().min(2, "Please enter your child's name.").max(80),
  childDob: z
    .string()
    .min(1, "Please enter your child's date of birth.")
    .refine((v) => {
      const age = ageInYears(v);
      return !Number.isNaN(age) && age >= 1 && age <= 18;
    }, "Please check the date of birth — children aged 1 to 18 can be enquired for."),
  stage: z.enum(stageSlugs, { error: "Please choose the stage you are enquiring for." }),
  academicYear: z.enum(academicYearOptions, { error: "Please choose an academic year." }),
  message: z.string().trim().max(1000, "Please keep your message under 1,000 characters.").optional().or(z.literal("")),
  consent: z.boolean().refine((v) => v === true, "Please agree so that our admissions team can contact you."),
  /** Honeypot — real visitors never see or fill this. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
