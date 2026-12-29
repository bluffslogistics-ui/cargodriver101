export const site = {
  name: "CargoDriver101",
  tagline: "Self-paced training for cargo van drivers and owner-operators",
  description:
    "CargoDriver101 is a training company with self-paced courses for people who want to become cargo van drivers or owner-operators. Each course includes a certificate of completion.",
  email: "info@cargodriver101.com",
  disclaimer:
    "Results vary. CargoDriver101 does not guarantee work, loads, contracts, or income.",
} as const;

export const jobDisclaimer =
  "Listings come from third parties. CargoDriver101 does not hire drivers or guarantee work.";

export const nav = [
  { href: "/courses", label: "Courses" },
  { href: "/jobs", label: "Jobs" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/access", label: "My courses" },
  { href: "/get-back-into-my-course", label: "Get back into my course" },
] as const;
