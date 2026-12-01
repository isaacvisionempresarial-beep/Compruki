"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertPanelAccess } from "@/server/panel-auth";
import { getCatalogProductById, saveProduct } from "@/server/catalog-store";
import {
  readCatalogActionMedia,
  savedProductMessage,
} from "@/server/catalog-actions-shared";
import type { SaveProductState } from "@/server/catalog-actions-types";
import {
  catalogSavePermissionError,
  readProductDraftFromForm,
} from "@/server/catalog-actions-save-draft";

export async function saveProductAction(_state: SaveProductState, formData: FormData): Promise<SaveProductState> {
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite cambiar el catálogo.", productId: null, message: null };
  }

  const media = await readCatalogActionMedia(formData);
  if ("error" in media) return { error: media.error, productId: null, message: null };

  const draft = readProductDraftFromForm(formData);
  const before = draft.id ? await getCatalogProductById(draft.id) : null;
  if (draft.id && !before) return { error: "Ese producto ya no está en el catálogo.", productId: null, message: null };

  const denied = catalogSavePermissionError(access, before, draft);
  if (denied) return denied;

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
