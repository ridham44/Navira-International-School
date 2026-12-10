import { createHash, timingSafeEqual } from "node:crypto";

import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

/**
 * Admin authentication (Auth.js v5).
 *
 * A single office account is configured through environment variables:
 * ADMIN_EMAIL, ADMIN_PASSWORD and AUTH_SECRET. Swap the Credentials provider
 * for Google / Microsoft Entra (or add a Prisma adapter + User table) when the
 * school's staff directory is ready.
 */

const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

/** Constant-time string comparison (hashing first equalises lengths). */
function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export const adminConfigured = Boolean(
  process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && process.env.AUTH_SECRET,
);

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      name: "Admissions office",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize(raw) {
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;
        if (!adminEmail || !adminPassword) return null;

        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;

        const emailOk = safeEqual(parsed.data.email.toLowerCase(), adminEmail.toLowerCase());
        const passwordOk = safeEqual(parsed.data.password, adminPassword);
        if (!emailOk || !passwordOk) return null;

        return { id: "admin", name: "Admissions Office", email: adminEmail };
      },
    }),
  ],
});
