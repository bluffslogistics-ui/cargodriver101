import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-5xl font-semibold text-navy">Page not found</h1>
      <p className="mt-4 text-muted">That page is not on the CargoDriver101 site.</p>
      <Link href="/" className="mt-6 inline-block font-semibold text-navy">
        Back to home
      </Link>
    </div>
  );
}
