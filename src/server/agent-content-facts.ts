import { groupedPurchaseBrandNote } from "@/lib/grouped-purchase-math";
import { factsFromProduct } from "@/server/agent-content-facts-map";
import { findProduct } from "@/server/agent-content-facts-find";
import { getGroupedPurchaseSettings } from "@/server/grouped-purchase-settings";

export { factsFromProduct, firstNonEmptyLine, getBrandGuidelines } from "@/server/agent-content-facts-map";
export { findProduct, listDraftableProducts } from "@/server/agent-content-facts-find";

export async function getProductFacts(sku: string) {
  const [product, grouped] = await Promise.all([findProduct(sku), getGroupedPurchaseSettings()]);
  if (!product) return null;
  const facts = factsFromProduct(product);
  return {
    ...facts,
    brandNotes: [...facts.brandNotes, groupedPurchaseBrandNote(grouped)],
  };
}
