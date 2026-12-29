import { requestIsAdmin } from "@/lib/admin";
import { insertListing, listAdminJobs, parseListingInput, setListingStatus } from "@/lib/jobs";

export async function GET() {
  if (!(await requestIsAdmin())) {
    return Response.json({ error: "Admin access required." }, { status: 401 });
  }
  const jobs = await listAdminJobs();
  return Response.json({ jobs });
}

export async function POST(request: Request) {
  if (!(await requestIsAdmin())) {
    return Response.json({ error: "Admin access required." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "The request could not be read." }, { status: 400 });
  }

  const action = typeof body.action === "string" ? body.action : "";
  if (action === "seed") {
    const parsed = parseListingInput(body);
    if ("error" in parsed) {
      return Response.json({ error: parsed.error }, { status: 400 });
    }
    const id = await insertListing(
      { ...parsed, payInfo: "" },
      {
        status: "approved",
        isFree: true,
        isSeed: true,
      },
    );
    return Response.json({ ok: true, id });
  }

  const id = typeof body.id === "string" ? body.id : "";
  if (action === "approve" || action === "reject" || action === "expire") {
    const status = action === "approve" ? "approved" : action === "reject" ? "rejected" : "expired";
    const updated = await setListingStatus(id, status);
    if (!updated) {
      return Response.json({ error: "That listing could not be updated." }, { status: 404 });
    }
    return Response.json({ ok: true });
  }

  return Response.json({ error: "Unknown action." }, { status: 400 });
}
