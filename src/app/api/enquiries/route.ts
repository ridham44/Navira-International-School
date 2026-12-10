import * as Sentry from "@sentry/nextjs";
import { NextResponse, type NextRequest } from "next/server";

import { getDb, hasDatabase } from "@/lib/db";
import { clientIp, createRateLimiter } from "@/lib/server/rate-limit";
import { enquirySchema } from "@/lib/validation/enquiry";

/* 5 submissions per IP per 10 minutes. */
const rateLimited = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function makeReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `NAV-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

export async function POST(request: NextRequest) {
  if (rateLimited(clientIp(request.headers))) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries from this connection. Please try again a little later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot filled → silently accept without storing.
  if (data.website) {
    return NextResponse.json({ ok: true, reference: makeReference() });
  }

  const reference = makeReference();
  const db = getDb();

  if (!db) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          ok: false,
          error: "Online enquiries are temporarily unavailable. Please contact the admissions office directly.",
        },
        { status: 503 },
      );
    }
    // Development without a database: accept and log so the flow can be tested end to end.
    console.info("[enquiry:dev] DATABASE_URL not set — enquiry not persisted", { reference, stage: data.stage });
    return NextResponse.json({ ok: true, reference, stored: false });
  }

  try {
    await db.enquiry.create({
      data: {
        reference,
        parentName: data.parentName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        childName: data.childName,
        childDob: new Date(`${data.childDob}T00:00:00.000Z`),
        stage: data.stage,
        academicYear: data.academicYear,
        message: data.message || null,
      },
    });
    return NextResponse.json({ ok: true, reference, stored: hasDatabase }, { status: 201 });
  } catch (error) {
    Sentry.captureException(error, { tags: { area: "enquiries" } });
    console.error("[enquiry] failed to store enquiry", error);
    return NextResponse.json(
      { ok: false, error: "We couldn't save your enquiry just now. Please try again in a moment." },
      { status: 500 },
    );
  }
}
