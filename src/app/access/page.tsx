import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PermanentAccessLinks } from "@/components/PermanentAccessLinks";
import { RestoreAccess } from "@/components/RestoreAccess";
import { getAccessSession } from "@/lib/access";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "My courses",
  description: "Open the CargoDriver101 courses you purchased.",
  robots: { index: false, follow: false },
};

async function AccessBody() {
  const session = await getAccessSession();
  const owned = (session?.grants ?? [])
    .map((slug) => getProduct(slug))
    .filter((product) => product !== undefined);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">My courses</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">Open your purchases</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        Access opens after a verified Stripe payment. Bookmark the permanent access link, or use Get
        back into my course from any device.
      </p>
      {owned.length > 0 ? (
        <ul className="mt-8 space-y-3">
          {owned.map((product) => (
            <li key={product.slug} className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xl font-semibold text-navy">{product.name}</p>
              <Link
                href={product.slug === "hipaa-osha" ? "/learn/hipaa-osha?lang=en" : `/learn/${product.slug}`}
                className="mt-2 inline-block font-semibold text-orange"
              >
                Continue
              </Link>
              {product.slug === "hipaa-osha" ? (
                <Link href="/learn/hipaa-osha?lang=es" className="mt-2 ml-4 inline-block font-semibold text-orange">
                  Español
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-muted">No purchase is open in this browser yet.</p>
      )}
      <PermanentAccessLinks sessionIds={session?.sessions ?? []} />
      <p className="mt-6">
        <Link href="/get-back-into-my-course" className="font-semibold text-navy">
          Get back into my course
        </Link>
      </p>
      <RestoreAccess />
    </div>
  );
}

export default function AccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-12 text-muted">Checking access…</div>}>
      <AccessBody />
    </Suspense>
  );
}
