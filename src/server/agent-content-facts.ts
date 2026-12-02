import { factsFromProduct } from "@/server/agent-content-facts-map";
import { findProduct } from "@/server/agent-content-facts-find";

export { factsFromProduct, firstNonEmptyLine, getBrandGuidelines } from "@/server/agent-content-facts-map";
export { findProduct, listDraftableProducts } from "@/server/agent-content-facts-find";

/** AG-03 · get_product_facts */
export async function getProductFacts(sku: string) {
  const product = await findProduct(sku);
  return product ? factsFromProduct(product) : null;
}
