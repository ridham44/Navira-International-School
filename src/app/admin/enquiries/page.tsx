import type { Metadata } from "next";
import { Suspense } from "react";

import { Logo } from "@/components/brand/logo";
import { getDb } from "@/lib/db";
import { requireAdmin } from "@/lib/server/admin";
import { stageOptions } from "@/lib/validation/enquiry";

import { logout } from "../actions";

export const metadata: Metadata = { title: "Enquiries" };

const dateFmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
const dobFmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });
const stageLabel = (slug: string) => stageOptions.find((s) => s.value === slug)?.label ?? slug;

export default function AdminEnquiriesPage() {
  return (
    <>
      <header className="border-b border-midnight/10 bg-white">
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Logo />
          <Suspense fallback={<span className="h-5 w-40 animate-pulse rounded bg-mist" />}>
            <AdminBadge />
          </Suspense>
        </div>
      </header>
      <main className="container-x py-12">
        <p className="eyebrow text-royal">Admissions office</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-midnight">Enquiries &amp; messages</h1>
        <Suspense fallback={<TableSkeleton />}>
          <Dashboard />
        </Suspense>
      </main>
    </>
  );
}

async function AdminBadge() {
  const admin = await requireAdmin();
  return (
    <div className="flex items-center gap-4 text-sm">
      <span className="hidden text-haze sm:inline">{admin.email}</span>
      <form action={logout}>
        <button
          type="submit"
          className="rounded-full border border-midnight/15 px-4 py-2 font-medium text-midnight transition-colors hover:border-midnight/40"
        >
          Sign out
        </button>
      </form>
    </div>
  );
}

async function Dashboard() {
  await requireAdmin();
  const db = getDb();

  if (!db) {
    return (
      <div className="mt-10 rounded-2xl border border-gold/40 bg-gold/10 p-6 text-gold-deep">
        <p className="font-semibold">No database is connected.</p>
        <p className="mt-1 text-sm">
          Set <code>DATABASE_URL</code> and run <code>npm run db:migrate</code> to start storing enquiries.
        </p>
      </div>
    );
  }

  const [enquiries, messages] = await Promise.all([
    db.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 200 }),
    db.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 200 }),
  ]);

  return (
    <div className="mt-10 space-y-14">
      <section aria-labelledby="enquiries-heading">
        <h2 id="enquiries-heading" className="font-display text-xl font-semibold text-midnight">
          Admission enquiries <span className="text-haze">({enquiries.length})</span>
        </h2>
        {enquiries.length === 0 ? (
          <Empty>No enquiries yet.</Empty>
        ) : (
          <Table head={["Received", "Reference", "Parent", "Child", "Stage", "Year", "Status"]}>
            {enquiries.map((e) => (
              <tr key={e.id} className="align-top">
                <Td className="whitespace-nowrap text-haze">{dateFmt.format(e.createdAt)}</Td>
                <Td className="font-mono text-xs">{e.reference}</Td>
                <Td>
                  <p className="font-medium text-midnight">{e.parentName}</p>
                  <a href={`mailto:${e.email}`} className="block text-royal hover:underline">{e.email}</a>
                  <a href={`tel:${e.phone}`} className="block text-haze">{e.phone}</a>
                </Td>
                <Td>
                  <p>{e.childName}</p>
                  <p className="text-haze">DOB {dobFmt.format(e.childDob)}</p>
                  {e.message && <p className="mt-2 max-w-xs text-haze">“{e.message}”</p>}
                </Td>
                <Td>{stageLabel(e.stage)}</Td>
                <Td className="whitespace-nowrap">{e.academicYear}</Td>
                <Td>
                  <span className="rounded-full bg-royal/10 px-2.5 py-1 text-xs font-semibold text-royal">
                    {e.status.replace("_", " ").toLowerCase()}
                  </span>
                </Td>
              </tr>
            ))}
          </Table>
        )}
      </section>

      <section aria-labelledby="messages-heading">
        <h2 id="messages-heading" className="font-display text-xl font-semibold text-midnight">
          Contact messages <span className="text-haze">({messages.length})</span>
        </h2>
        {messages.length === 0 ? (
          <Empty>No messages yet.</Empty>
        ) : (
          <Table head={["Received", "From", "Topic", "Message"]}>
            {messages.map((m) => (
              <tr key={m.id} className="align-top">
                <Td className="whitespace-nowrap text-haze">{dateFmt.format(m.createdAt)}</Td>
                <Td>
                  <p className="font-medium text-midnight">{m.name}</p>
                  <a href={`mailto:${m.email}`} className="block text-royal hover:underline">{m.email}</a>
                  {m.phone && <p className="text-haze">{m.phone}</p>}
                </Td>
                <Td>{m.topic}</Td>
                <Td className="max-w-md whitespace-pre-line">{m.message}</Td>
              </tr>
            ))}
          </Table>
        )}
      </section>
    </div>
  );
}

function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-midnight/10 bg-white">
      <table className="w-full min-w-[48rem] text-left text-sm">
        <thead className="border-b border-midnight/10 bg-mist/50 text-xs uppercase tracking-wider text-haze">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-midnight/8">{children}</tbody>
      </table>
    </div>
  );
}

function Td({ className, children }: { className?: string; children: React.ReactNode }) {
  return <td className={`px-4 py-4 ${className ?? ""}`}>{children}</td>;
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 rounded-2xl border border-dashed border-midnight/15 bg-white p-8 text-center text-haze">{children}</p>;
}

function TableSkeleton() {
  return (
    <div className="mt-10 space-y-3">
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="h-14 animate-pulse rounded-xl bg-white" />
      ))}
    </div>
  );
}
