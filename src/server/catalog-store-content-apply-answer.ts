import { type CatalogProduct } from "@/lib/catalog";
import { DEMO_USER } from "@/lib/demo-account";
import { emptyMedia } from "@/server/catalog-store-io";
import { getProductBySku } from "@/server/catalog-store-read";
import { saveProduct } from "@/server/catalog-store-mutate";
import { productToContentDraft } from "@/server/catalog-store-content-apply-draft";

export async function appendProductAnswerLine(sku: string, line: string, actorName = DEMO_USER.name): Promise<{ error: string | null; product: CatalogProduct | null }> {
  const product = await getProductBySku(sku);
  if (!product) return { error: `No encontré ${sku.trim().toUpperCase() || "ese SKU"} en el catálogo.`, product: null };
  const trimmed = line.trim().replace(/\s+/g, " ").slice(0, 400);
  if (!trimmed) return { error: "Escribe la respuesta que quieres anotar en la ficha.", product: null };

  const nextAnswers = product.answers.trim() ? `${product.answers.trim()}\n${trimmed}` : trimmed;
  const draft = productToContentDraft(product, { answers: nextAnswers.slice(0, 4000) });
  return saveProduct(draft, actorName, emptyMedia(), "Anotó una respuesta para el comprador.");
}
