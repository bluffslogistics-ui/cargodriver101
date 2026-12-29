"use client";

import { useMemo, useState } from "react";

export function CertificateView({
  courseTitle,
  email,
  issued,
  certificateId,
}: {
  courseTitle: string;
  email: string;
  issued: string;
  certificateId: string;
}) {
  const fallbackName = useMemo(() => email || "Student", [email]);
  const [studentName, setStudentName] = useState(fallbackName);

  return (
    <div>
      <label className="mb-4 block text-sm font-semibold text-navy print:hidden">
        Name on the certificate
        <input
          value={studentName}
          onChange={(event) => setStudentName(event.target.value)}
          className="mt-2 w-full rounded-md border border-line bg-white px-3 py-2 font-normal text-ink"
        />
      </label>
      <article className="certificate-sheet relative overflow-hidden bg-[#fbf8f2] px-6 py-10 text-center shadow-sm sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute inset-3 border-[3px] border-navy" />
        <div className="pointer-events-none absolute inset-5 border border-orange" />
        <span className="absolute left-7 top-7 h-2.5 w-2.5 bg-orange" />
        <span className="absolute right-7 top-7 h-2.5 w-2.5 bg-orange" />
        <span className="absolute bottom-7 left-7 h-2.5 w-2.5 bg-orange" />
        <span className="absolute bottom-7 right-7 h-2.5 w-2.5 bg-orange" />
        <p className="relative text-sm font-semibold uppercase tracking-[0.28em] text-navy">
          CargoDriver101
        </p>
        <div className="relative mx-auto mt-2 h-px w-40 bg-orange" />
        <h1 className="relative mt-6 font-serif text-4xl text-navy sm:text-5xl">
          Certificate of Completion
        </h1>
        <p className="relative mt-5 italic text-muted">This certificate is awarded to</p>
        <p className="relative mx-auto mt-8 max-w-xl border-b border-navy pb-2 text-2xl text-navy">
          {studentName.trim() || fallbackName}
        </p>
        <p className="relative mt-2 text-sm italic text-muted">Student name</p>
        <p className="relative mt-8 text-muted">for completing the self-paced course</p>
        <p className="relative mx-auto mt-8 max-w-xl border-b border-navy pb-2 text-2xl text-navy">
          {courseTitle}
        </p>
        <p className="relative mt-2 text-sm italic text-muted">Course name</p>
        <div className="relative mt-12 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="border-b border-navy pb-2 text-navy">{issued}</p>
            <p className="mt-2 text-sm italic text-muted">Date</p>
          </div>
          <div>
            <p className="border-b border-navy pb-2 text-navy">{certificateId}</p>
            <p className="mt-2 text-sm italic text-muted">Certificate ID</p>
          </div>
        </div>
        <p className="relative mt-10 text-sm font-semibold tracking-[0.18em] text-navy">
          CARGODRIVER101
        </p>
        <p className="relative mt-2 text-sm text-muted">Training company</p>
        <p className="relative text-sm text-muted">Founded by the team behind QuickCourier</p>
        <p className="relative mt-1 text-sm text-muted">
          This certificate of completion confirms course completion only
        </p>
      </article>
      <button
        type="button"
        onClick={() => window.print()}
        className="mt-6 inline-flex min-h-11 items-center rounded-md bg-navy px-4 font-semibold text-white print:hidden"
      >
        Print certificate
      </button>
    </div>
  );
}
