"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertPanelAccess } from "@/server/panel-auth";
import { getCatalogProductById, saveProduct } from "@/server/catalog-store";
import { readCatalogActionMedia, savedProductMessage } from "@/server/catalog-actions-shared";
import type { SaveProductState } from "@/server/catalog-actions-types";
import { catalogSavePermissionError, readProductDraftFromForm } from "@/server/catalog-actions-save-draft";

export async function saveProductAction(_state: SaveProductState, formData: FormData): Promise<SaveProductState> {
  const fail = (error: string): SaveProductState => ({ error, productId: null, message: null });
  const access = await assertPanelAccess();
  if (!access) return fail("Tu sesión no permite cambiar el catálogo.");
  const media = await readCatalogActionMedia(formData);
  if ("error" in media) return fail(media.error);
  const draft = readProductDraftFromForm(formData);
  const before = draft.id ? await getCatalogProductById(draft.id) : null;
  if (draft.id && !before) return fail("Ese producto ya no está en el catálogo.");
  const denied = catalogSavePermissionError(access, before, draft);
  if (denied) return denied;
  const previousSku = String(formData.get("previousSku") ?? "");
  const result = await saveProduct(draft, access.actorName, media);
  if (result.error || !result.product) return fail(result.error ?? "No se pudo guardar el producto.");
  const savedSku = result.product.sku;
  revalidatePath("/panel/catalogo");
  revalidatePath(`/panel/catalogo/${savedSku}`);
  revalidatePath("/panel/rentabilidad");
  revalidatePath("/tienda");
  revalidatePath(`/tienda/producto/${savedSku}`);
  const created = !String(formData.get("id") ?? "");
  if (created || previousSku.trim().toUpperCase() !== savedSku) {
    redirect(`/panel/catalogo/${savedSku}`);
  }
  return { error: null, productId: result.product.id, message: savedProductMessage(before, result.product) };
}
