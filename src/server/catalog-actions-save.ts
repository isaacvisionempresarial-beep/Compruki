"use server";

import { assertPanelAccess } from "@/server/panel-auth";
import { getCatalogProductById } from "@/server/catalog-store";
import { readCatalogActionMedia } from "@/server/catalog-actions-shared";
import type { SaveProductState } from "@/server/catalog-actions-types";
import { catalogSavePermissionError, readProductDraftFromForm } from "@/server/catalog-actions-save-draft";
import { runProductSave } from "@/server/catalog-actions-save-run";

export async function saveProductAction(_state: SaveProductState, formData: FormData): Promise<SaveProductState> {
  const fail = (error: string): SaveProductState => ({ error, productId: null, message: null });
  const access = await assertPanelAccess();
  if (!access) return fail("Tu sesión no permite cambiar el catálogo.");
  const media = await readCatalogActionMedia(formData);
  if ("error" in media) return fail(media.error);
  const draft = readProductDraftFromForm(formData), before = draft.id ? await getCatalogProductById(draft.id) : null;
  if (draft.id && !before) return fail("Ese producto ya no está en el catálogo.");
  const denied = catalogSavePermissionError(access, before, draft);
  return denied ?? runProductSave(formData, draft, access.actorName, media, before);
}
