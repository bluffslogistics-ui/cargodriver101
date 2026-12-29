import { connection } from "next/server";
import { checkoutConfigured } from "@/lib/stripe";

export async function GET() {
  await connection();
  return Response.json(
    { ready: checkoutConfigured() },
    { headers: { "cache-control": "no-store" } },
  );
}
