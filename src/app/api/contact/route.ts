import * as Sentry from "@sentry/nextjs";
import { NextResponse, type NextRequest } from "next/server";

import { getDb } from "@/lib/db";
import { clientIp, createRateLimiter } from "@/lib/server/rate-limit";
import { contactSchema } from "@/lib/validation/contact";

const rateLimited = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

export async function POST(request: NextRequest) {
  if (rateLimited(clientIp(request.headers))) {
    return NextResponse.json(
      { ok: false, error: "Too many messages from this connection. Please try again a little later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const data = parsed.data;
  if (data.website) return NextResponse.json({ ok: true });

  const db = getDb();
  if (!db) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { ok: false, error: "Messages are temporarily unavailable. Please try again later." },
        { status: 503 },
      );
    }
    console.info("[contact:dev] DATABASE_URL not set — message not persisted", { topic: data.topic });
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    await db.contactMessage.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        phone: data.phone || null,
        topic: data.topic,
        message: data.message,
      },
    });
    return NextResponse.json({ ok: true, stored: true }, { status: 201 });
  } catch (error) {
    Sentry.captureException(error, { tags: { area: "contact" } });
    console.error("[contact] failed to store message", error);
    return NextResponse.json(
      { ok: false, error: "We couldn't send your message just now. Please try again in a moment." },
      { status: 500 },
    );
  }
}
