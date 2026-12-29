import Stripe from "stripe";

export function checkoutConfigured(): boolean {
  return (process.env.STRIPE_SECRET_KEY?.trim() ?? "") !== "";
}

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (key === "") return null;
  return new Stripe(key, { apiVersion: "2026-12-16.endive" });
}

export function webhookConfigured(): boolean {
  return (process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "") !== "";
}

export function randomLetters(length: number): string {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}
