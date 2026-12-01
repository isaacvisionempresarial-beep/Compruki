"use server";

import { finishSavedProduct } from "@/server/catalog-actions-save-finish";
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
  const result = await saveProduct(draft, access.actorName, media);
  if (result.error || !result.product) return fail(result.error ?? "No se pudo guardar el producto.");
  finishSavedProduct(formData, result.product.sku);
  return { error: null, productId: result.product.id, message: savedProductMessage(before, result.product) };
}
