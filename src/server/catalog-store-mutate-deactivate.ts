import type { ProductDraft } from "@/lib/catalog";
import { DEMO_USER } from "@/lib/demo-account";
import { readProducts } from "@/server/catalog-store-io";
import { saveProduct } from "@/server/catalog-store-mutate-save";

export async function deactivateProduct(id: string, actorName = DEMO_USER.name) {
  const products = await readProducts();
  const current = products.find((product) => product.id === id);
  if (!current) return { error: "Ese producto ya no está en el catálogo.", product: null };

  if (!current.available) return { error: null, product: current };

  const draft: ProductDraft = {
    id: current.id,
    title: current.title,
    description: current.description,
    highlights: current.highlights,
    answers: current.answers,
    sku: current.sku,
    externalRef: current.externalRef,
    category: current.category,
    price: current.price,
    cost: current.cost,
    shipping: current.shipping,
    commissions: current.commissions,
    published: current.published,
    available: false,
    variants: current.variants,
    sizeKind: current.sizeKind ?? "",
  };
  return saveProduct(draft, actorName);
}