import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/** True when a database has been configured for this environment. */
export const hasDatabase = Boolean(process.env.DATABASE_URL);

/**
 * Lazily-created Prisma client (one per process, reused across hot reloads).
 * Returns null when DATABASE_URL is not set so the site still runs without a DB.
 */
export function getDb(): PrismaClient | null {
  if (!hasDatabase) return null;
  if (!globalForPrisma.prisma) {
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
    globalForPrisma.prisma = new PrismaClient({ adapter });
  }
  return globalForPrisma.prisma;
}
