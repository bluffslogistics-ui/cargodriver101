import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { getDownload } from "@/lib/content";
import { getProduct, type ProductSlug } from "@/lib/products";

function contentTypeFor(filename: string): string {
  if (filename.endsWith(".pdf")) return "application/pdf";
  if (filename.endsWith(".xlsx")) {
    return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  }
  if (filename.endsWith(".docx")) {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  }
  if (filename.endsWith(".csv")) return "text/csv; charset=utf-8";
  return "application/octet-stream";
}

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string; id: string }> },
) {
  const { slug, id } = await context.params;
  const lang = new URL(request.url).searchParams.get("lang") === "es" ? "es" : "en";
  const product = getProduct(slug);
  if (!product) return new Response("Not found", { status: 404 });

  const session = await getAccessSession();
  if (!sessionHasAccess(session, product.slug as ProductSlug)) {
    return new Response("Purchase required", { status: 403 });
  }

  const file = await getDownload(slug, id, lang);
  if (!file) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(file.body), {
    headers: {
      "content-type": contentTypeFor(file.download.filename),
      "content-disposition": `attachment; filename="${file.download.filename}"`,
      "cache-control": "private, no-store",
    },
  });
}
