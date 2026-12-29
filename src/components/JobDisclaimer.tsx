import { jobDisclaimer } from "@/lib/site";

export function JobDisclaimer() {
  return (
    <p className="rounded-xl border border-line bg-white px-4 py-3 text-sm leading-6 text-muted">
      {jobDisclaimer} Pay figures appear only when the posting company provided them. A listing is
      not an offer from CargoDriver101. External listings were found on the named source; apply on
      the employer&apos;s site.
    </p>
  );
}
