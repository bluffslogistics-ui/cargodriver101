import { accessPathForSession, absoluteAccessUrl } from "@/lib/access-links";
import { emailConfigured, sendAccessEmail } from "@/lib/email";
import { trustedEmailOrigin } from "@/lib/origin";
import { getProduct } from "@/lib/products";
import { paidCoursePurchasesForEmail } from "@/lib/purchases";
import { checkoutConfigured } from "@/lib/stripe";

const hits = new Map<string, number[]>();

function limited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => time > now - 60_000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 6;
}

function genericReply() {
  return Response.json({
    ok: true,
    message:
      "If that email matches a paid CargoDriver101 purchase, the access link is on its way. Check the inbox and spam folder. The link is not shown on this page.",
  });
}

export async function POST(request: Request) {
  if (!checkoutConfigured()) {
    return Response.json({ error: "Checkout coming soon." }, { status: 503 });
  }
  if (!emailConfigured()) {
    return Response.json(
      { error: "Access-link email is not configured yet." },
      { status: 503 },
    );
  }

  const origin = trustedEmailOrigin(request);
  if (!origin) {
    return Response.json({ error: "The access email could not be sent from this page." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Please wait a moment and try again." }, { status: 429 });
  }

  let email = "";
  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  } catch {
    return Response.json({ error: "Enter the email used at checkout." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return Response.json({ error: "Enter the email used at checkout." }, { status: 400 });
  }

  const purchases = await paidCoursePurchasesForEmail(email);
  if (purchases.length > 0) {
    const links = [];
    for (const purchase of purchases) {
      const product = getProduct(purchase.productSlug);
      if (!product) continue;
      links.push({
        name: product.name,
        url: absoluteAccessUrl(origin, await accessPathForSession(purchase.sessionId)),
      });
    }
    await sendAccessEmail(email, links);
  }

  return genericReply();
}
