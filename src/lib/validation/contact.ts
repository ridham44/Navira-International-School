import { z } from "zod";

export const contactTopics = ["Admissions", "General enquiry", "Careers", "Partnerships", "Feedback"] as const;

/** Shared by the contact form (client) and the API route (server). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.email("Please enter a valid email address.").trim().max(120),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => v === "" || /^\+?\d{10,15}$/.test(v), "Please enter a valid phone number.")
    .optional(),
  topic: z.enum(contactTopics, { error: "Please choose a topic." }),
  message: z.string().trim().min(10, "Please write at least a short message (10+ characters).").max(2000),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.input<typeof contactSchema>;
export type Contact = z.output<typeof contactSchema>;
