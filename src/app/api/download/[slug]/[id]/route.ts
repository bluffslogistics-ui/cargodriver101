import { getAccessSession, sessionHasAccess } from "@/lib/access";
import { getDownload } from "@/lib/content";
import { getProduct, type ProductSlug } from "@/lib/products";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string; id: string }> },
) {
  const { slug, id } = await context.params;
  const product = getProduct(slug);
  if (!product) return new Response("Not found", { status: 404 });

  const session = await getAccessSession();
  if (!sessionHasAccess(session, product.slug as ProductSlug)) {
    return new Response("Purchase required", { status: 403 });
  }

  const file = await getDownload(slug, id);
  if (!file) return new Response("Not found", { status: 404 });

  const type = file.download.filename.endsWith(".csv") ? "text/csv; charset=utf-8" : "text/plain; charset=utf-8";
  return new Response(file.body, {
    headers: {
      "content-type": type,
      "content-disposition": `attachment; filename="${file.download.filename}"`,
      "cache-control": "private, no-store",
    },
  });
}
