import { site } from "./site";

export function emailConfigured(): boolean {
  return (process.env.RESEND_API_KEY?.trim() ?? "") !== "";
}

export async function sendAccessEmail(to: string, links: { name: string; url: string }[]): Promise<boolean> {
  const key = process.env.RESEND_API_KEY?.trim() ?? "";
  if (key === "" || links.length === 0) return false;

  const from = process.env.RESEND_FROM_EMAIL?.trim() || `CargoDriver101 <${site.email}>`;
  const lines = links.map((link) => `${link.name}: ${link.url}`).join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${key}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: "Your CargoDriver101 course access link",
      text: [
        "Use this permanent link to open the CargoDriver101 course you purchased:",
        "",
        lines,
        "",
        "The link does not expire. Bookmark it so you can return from any device.",
        "CargoDriver101 is a training company. Courses are self-paced.",
      ].join("\n"),
    }),
  });
  return response.ok;
}
