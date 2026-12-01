import { type CatalogProduct, type ProductDraft } from "@/lib/catalog";
import { DEMO_USER } from "@/lib/demo-account";
import { emptyMedia } from "@/server/catalog-store-io";
import { getProductBySku } from "@/server/catalog-store-read";
import { saveProduct } from "@/server/catalog-store-mutate";
import type { ContentDraftApplyInput } from "@/server/catalog-store-content-types";
import { proposeDraftFields } from "@/server/catalog-store-content-shared";

export async function appendProductAnswerLine(
  sku: string,
  line: string,
  actorName = DEMO_USER.name,
): Promise<{ error: string | null; product: CatalogProduct | null }> {
  const product = await getProductBySku(sku);
  if (!product) return { error: `No encontré ${sku.trim().toUpperCase() || "ese SKU"} en el catálogo.`, product: null };
  const trimmed = line.trim().replace(/\s+/g, " ").slice(0, 400);
  if (!trimmed) return { error: "Escribe la respuesta que quieres anotar en la ficha.", product: null };

  const nextAnswers = product.answers.trim() ? `${product.answers.trim()}\n${trimmed}` : trimmed;
  const draft: ProductDraft = {
    id: product.id,
    title: product.title,
    description: product.description,
    highlights: product.highlights,
    answers: nextAnswers.slice(0, 4000),
    sku: product.sku,
    externalRef: product.externalRef,
    category: product.category,
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
    published: product.published,
    available: product.available,
    variants: product.variants,
    sizeKind: product.sizeKind ?? "",
  };
  return saveProduct(draft, actorName, emptyMedia(), "Anotó una respuesta para el comprador.");
}

/** Aplica un borrador aprobado al catálogo local (escritura supervisada). */
export async function applyApprovedContentDraft(
  input: ContentDraftApplyInput,
  actorName: string,
): Promise<{ error: string | null; applied: boolean }> {
  const product = await getProductBySku(input.sku);
  if (!product) return { error: `No encontré ${input.sku} en el catálogo local.`, applied: false };

  const proposed = proposeDraftFields(product, input);
  const sameText =
    proposed.title.trim() === product.title.trim() &&
    proposed.description.trim() === product.description.trim() &&
    proposed.highlights.trim() === product.highlights.trim() &&
    proposed.answers.trim() === product.answers.trim();
  if (sameText) return { error: null, applied: false };

  const draft: ProductDraft = {
    id: product.id,
    title: proposed.title,
    description: proposed.description,
    highlights: proposed.highlights,
    answers: proposed.answers,
    sku: product.sku,
    externalRef: product.externalRef,
    category: product.category,
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
    published: product.published,
    available: product.available,
    variants: product.variants,
    sizeKind: product.sizeKind ?? "",
  };

  const lead =
    input.channel === "ficha"
      ? "Borrador de ficha aprobado."
      : input.channel === "anuncio"
        ? "Borrador de anuncio aprobado."
        : "Borrador de WhatsApp aprobado.";
  const result = await saveProduct(draft, actorName, emptyMedia(), lead);
  if (result.error || !result.product) {
    return { error: result.error ?? "No se pudo aplicar el borrador al catálogo.", applied: false };
  }
  return { error: null, applied: true };
}