import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">
            A training company with self-paced courses for people who want to become cargo van drivers
            or owner-operators. Start and finish at your own pace.
          </p>
        </div>
        <div className="text-sm">
          <p className="display text-lg text-white">Explore</p>
          <div className="mt-3 flex flex-col gap-2 text-white/80">
            <Link href="/courses">Courses</Link>
            <Link href="/jobs">Jobs</Link>
            <Link href="/post-a-job">Post a job</Link>
            <Link href="/products/full-system">Full System</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/access">My courses</Link>
            <Link href="/get-back-into-my-course">Get back into my course</Link>
          </div>
        </div>
        <div className="text-sm">
          <p className="display text-lg text-white">Policies</p>
          <div className="mt-3 flex flex-col gap-2 text-white/80">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/refund">Refund policy</Link>
            <Link href="/accessibility">Accessibility</Link>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs leading-5 text-white/65">
          <p>{site.disclaimer}</p>
          <p className="mt-1">
            Job board listings come from third parties. CargoDriver101 does not hire drivers or
            guarantee work.
          </p>
          <p className="mt-1">© 2026 CargoDriver101. Training company.</p>
        </div>
      </div>
    </footer>
  );
}
