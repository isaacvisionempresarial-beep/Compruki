import { type CatalogProduct, type ProductDraft } from "@/lib/catalog";

export function productToContentDraft(
  product: CatalogProduct,
  overrides: Partial<Pick<ProductDraft, "title" | "description" | "highlights" | "answers">> = {},
): ProductDraft {
  return {
    id: product.id,
    title: overrides.title ?? product.title,
    description: overrides.description ?? product.description,
    highlights: overrides.highlights ?? product.highlights,
    answers: overrides.answers ?? product.answers,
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
}

export function contentDraftLead(channel: string) {
  if (channel === "ficha") return "Borrador de ficha aprobado.";
  if (channel === "anuncio") return "Borrador de anuncio aprobado.";
  return "Borrador de WhatsApp aprobado.";
}
