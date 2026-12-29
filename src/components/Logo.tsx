import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 no-underline">
      <span
        aria-hidden="true"
        className="grid h-9 w-9 place-items-center rounded-md bg-orange text-sm font-bold text-white"
      >
        CD
      </span>
      <span className={`display text-xl font-semibold tracking-wide ${light ? "text-white" : "text-navy"}`}>
        CargoDriver101
      </span>
    </Link>
  );
}
