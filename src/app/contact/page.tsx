import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact CargoDriver101 at info@cargodriver101.com.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Contact</p>
      <h1 className="mt-2 text-5xl font-semibold text-navy">Write to the training company</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        For course questions, purchase access, or refund requests, email{" "}
        <a className="font-semibold text-navy" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </p>
      <div className="mt-8 rounded-2xl border border-line bg-white p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Email</p>
        <p className="mt-2 text-2xl font-semibold text-navy">{site.email}</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          Include the email used at checkout if you are writing about a purchase. Do not send payment
          card numbers by email.
        </p>
      </div>
    </div>
  );
}
