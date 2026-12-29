import type { Metadata } from "next";
import Link from "next/link";
import { RecoverAccessForm } from "@/components/RecoverAccessForm";

export const metadata: Metadata = {
  title: "Get back into my course",
  description: "Email the permanent access link for a CargoDriver101 purchase.",
  robots: { index: false, follow: false },
};

export default function GetBackIntoMyCoursePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Course access</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">Get back into my course</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        Enter the email from your Stripe checkout. We check paid checkout sessions for that email
        and send the permanent access link if a purchase is found. The link is not displayed here.
      </p>
      <RecoverAccessForm />
      <p className="mt-6 text-sm text-muted">
        Already have the link? Open it from your email or bookmark. You can also return through{" "}
        <Link href="/access" className="font-semibold text-navy">
          My courses
        </Link>{" "}
        on a browser that already has access.
      </p>
    </div>
  );
}
