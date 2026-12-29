import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { AdminJobs } from "@/components/AdminJobs";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { adminConfigured, requestIsAdmin } from "@/lib/admin";
import { listAdminJobs } from "@/lib/jobs";

export const metadata: Metadata = {
  title: "Job admin",
  robots: { index: false, follow: false },
};

async function AdminBody() {
  await connection();
  const configured = adminConfigured();
  const signedIn = configured && (await requestIsAdmin());

  if (!signedIn) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-4xl font-semibold text-navy">Job admin</h1>
        <p className="mt-4 text-muted">
          {configured
            ? "Enter the admin token to review listings."
            : "Admin access is not configured yet."}
        </p>
        {configured ? <AdminLoginForm /> : null}
      </div>
    );
  }

  const jobs = await listAdminJobs();
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-semibold text-navy">Job admin</h1>
      <p className="mt-3 text-muted">
        Approve, reject, or expire listings. Paid listings stay pending until approval. Import
        external openings as JSON.
      </p>
      <AdminJobs jobs={jobs} />
    </div>
  );
}

export default function AdminJobsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Opening admin…</div>}>
      <AdminBody />
    </Suspense>
  );
}
