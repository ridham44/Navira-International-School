import type { Metadata } from "next";
import Link from "next/link";

import { adminConfigured } from "@/auth";
import { Logo } from "@/components/brand/logo";
import { OrbitRings } from "@/components/brand/orbit-rings";

import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-midnight px-5 py-16">
      <div aria-hidden className="starfield absolute inset-0 opacity-60" />
      <OrbitRings tone="light" className="pointer-events-none absolute -right-40 -top-40 size-[44rem] opacity-40" />
      <div className="relative w-full max-w-md rounded-[1.75rem] bg-white p-8 shadow-2xl shadow-black/30 sm:p-10">
        <Logo />
        <h1 className="mt-8 font-display text-2xl font-semibold tracking-tight text-midnight">Admissions office</h1>
        <p className="mt-2 text-sm text-haze">Sign in to review enquiries and contact messages.</p>
        {!adminConfigured && (
          <p className="mt-6 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold-deep">
            Admin access isn&apos;t configured yet. Set <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code> and{" "}
            <code>AUTH_SECRET</code> in the environment.
          </p>
        )}
        <div className="mt-8">
          <LoginForm disabled={!adminConfigured} />
        </div>
        <Link href="/" className="link-underline mt-8 inline-block text-sm text-haze hover:text-midnight">
          ← Back to the website
        </Link>
      </div>
    </main>
  );
}
