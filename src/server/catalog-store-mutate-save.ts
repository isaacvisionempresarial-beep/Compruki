import { DEMO_USER } from "@/lib/demo-account";
import { validateProduct, type ProductDraft } from "@/lib/catalog";
import { emptyMedia, readProducts, type MediaUpdate } from "@/server/catalog-store-io";
import { persistSavedProduct } from "@/server/catalog-store-mutate-save-persist";

export async function saveProduct(draft: ProductDraft, actorName = DEMO_USER.name, media: MediaUpdate = emptyMedia(), historyLead = "") {
  const products = await readProducts(), error = validateProduct(draft, products);
  if (error) return { error, product: null };
  const current = draft.id ? products.find((product) => product.id === draft.id) : undefined;
  if (draft.id && !current) return { error: "Ese producto ya no está en el catálogo.", product: null };
  return persistSavedProduct(draft, products, current, actorName, media, historyLead);
}
