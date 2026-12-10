import "server-only";

import { redirect } from "next/navigation";
import { connection } from "next/server";

import { auth } from "@/auth";

export type Admin = { name: string; email: string };

/**
 * Data Access Layer entry point for the admin area: reads the session at
 * request time and redirects to the login page when there isn't one.
 * Call it inside a <Suspense> boundary (Cache Components).
 */
export async function requireAdmin(): Promise<Admin> {
  // Session reads are per-request; signal that before Auth.js touches crypto.
  await connection();
  const session = await auth();
  if (!session?.user?.email) redirect("/admin/login");
  return { name: session.user.name ?? "Admin", email: session.user.email };
}
