import { listProducts } from "@/server/catalog-store";
import { factsFromProduct } from "@/server/agent-content-facts-map";

export {
  factsFromProduct,
  firstNonEmptyLine,
  getBrandGuidelines,
} from "@/server/agent-content-facts-map";

/** AG-03 · get_product_facts */
export async function getProductFacts(sku: string) {
  const product = await findProduct(sku);
  if (!product) return null;
  return factsFromProduct(product);
}

export async function listDraftableProducts() {
  const products = await listProducts();
  return products
    .map((product) => ({ sku: product.sku, title: product.title }))
    .sort((a, b) => a.title.localeCompare(b.title, "es"));
}

export async function findProduct(sku: string) {
  const products = await listProducts();
  return products.find((product) => product.sku === sku.trim().toUpperCase()) ?? null;
}
