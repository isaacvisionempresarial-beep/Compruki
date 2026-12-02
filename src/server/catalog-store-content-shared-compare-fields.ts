import type { CatalogFieldDiff, ContentDraftApplyInput } from "@/server/catalog-store-content-types";

export const applyTargetLabel = (channel: ContentDraftApplyInput["channel"]) => channel === "ficha" ? "título y descripción del producto" : channel === "anuncio" ? "destacados del producto" : "respuestas / WhatsApp del producto";

export function fieldDiff(field: string, before: string, after: string): CatalogFieldDiff {
  const left = before.trim() || "(vacío)", right = after.trim() || "(vacío)";
  return { field, before: left, after: right, changed: left !== right };
}
