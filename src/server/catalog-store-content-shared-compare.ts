import type { CatalogProduct } from "@/lib/catalog";
import type { CatalogFieldDiff, ContentDraftApplyInput, ContentDraftComparison } from "@/server/catalog-store-content-types";
import { proposeDraftFields } from "@/server/catalog-store-content-shared-propose";
import { applyTargetLabel, fieldDiff } from "@/server/catalog-store-content-shared-compare-fields";
export function compareDraftToProduct(product: CatalogProduct | null, input: ContentDraftApplyInput): ContentDraftComparison {
  if (!product) return { error: `No encontré ${input.sku} en el catálogo local.`, diffs: [], applyTarget: applyTargetLabel(input.channel), fallbackTitle: "" };
  const proposed = proposeDraftFields(product, input);
  const diffs: CatalogFieldDiff[] = input.channel === "ficha"
    ? [fieldDiff("Título", product.title, proposed.title), fieldDiff("Descripción", product.description, proposed.description)]
    : input.channel === "anuncio" ? [fieldDiff("Destacados", product.highlights, proposed.highlights)] : [fieldDiff("Respuestas / WhatsApp", product.answers, proposed.answers)];
  return { error: null, diffs, applyTarget: applyTargetLabel(input.channel), fallbackTitle: product.title };
}
