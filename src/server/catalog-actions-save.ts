"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parsePesos, parseVariants, type ProductDraft } from "@/lib/catalog";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { getCatalogProductById, saveProduct } from "@/server/catalog-store";
import {
  commercialChanges,
  readCatalogActionMedia,
  savedProductMessage,
} from "@/server/catalog-actions-shared";
import type { SaveProductState } from "@/server/catalog-actions-types";

export async function saveProductAction(_state: SaveProductState, formData: FormData): Promise<SaveProductState> {
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite cambiar el catálogo.", productId: null, message: null };
  }

  const price = parsePesos(String(formData.get("price") ?? ""));
  const cost = parsePesos(String(formData.get("cost") ?? ""));
  const shipping = parsePesos(String(formData.get("shipping") ?? ""));
  const commissions = parsePesos(String(formData.get("commissions") ?? ""));

  const media = await readCatalogActionMedia(formData);
  if ("error" in media) return { error: media.error, productId: null, message: null };

  const draft: ProductDraft = {
    id: String(formData.get("id") ?? "") || undefined,
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    highlights: String(formData.get("highlights") ?? ""),
    answers: String(formData.get("answers") ?? ""),
    sku: String(formData.get("sku") ?? ""),
    externalRef: String(formData.get("externalRef") ?? ""),
    category: String(formData.get("category") ?? ""),
    price: price ?? Number.NaN,
    cost: cost ?? Number.NaN,
    shipping: shipping ?? Number.NaN,
    commissions: commissions ?? Number.NaN,
    published: formData.get("published") === "on",
    available: formData.get("unavailable") !== "on",
    variants: parseVariants(String(formData.get("variants") ?? "")),
    sizeKind: formData.get("sizeKind") === "tamano" ? "tamano" : formData.get("sizeKind") === "talla" ? "talla" : "",
  };

  const before = draft.id ? await getCatalogProductById(draft.id) : null;
  if (draft.id && !before) return { error: "Ese producto ya no está en el catálogo.", productId: null, message: null };

  if (!hasPermission(access, "catalog_manage")) {
    if (!before) {
      return { error: "Tu rol no permite crear productos.", productId: null, message: null };
    }
    const blocked = commercialChanges(before, draft);
    if (blocked.length > 0) {
      return {
        error: `Tu rol no permite cambiar ${blocked.join(", ")}.`,
        productId: null,
        message: null,
      };
    }
  }

  const previousSku = String(formData.get("previousSku") ?? "");
  const result = await saveProduct(draft, access.actorName, media);
  if (result.error || !result.product) {
    return { error: result.error ?? "No se pudo guardar el producto.", productId: null, message: null };
  }

  revalidatePath("/panel/catalogo");
  revalidatePath(`/panel/catalogo/${result.product.sku}`);
  revalidatePath("/panel/rentabilidad");
  revalidatePath("/tienda");
  revalidatePath(`/tienda/producto/${result.product.sku}`);
  const created = !String(formData.get("id") ?? "");
  if (created || previousSku.trim().toUpperCase() !== result.product.sku) {
    redirect(`/panel/catalogo/${result.product.sku}`);
  }
  return {
    error: null,
    productId: result.product.id,
    message: savedProductMessage(before, result.product),
  };
}