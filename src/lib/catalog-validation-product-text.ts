import type { ProductDraft } from "@/lib/catalog-types";

export function validateProductText(draft: ProductDraft) {
  if (draft.description.trim().length > 2000) return "La descripción es demasiado larga.";
  if (draft.highlights.trim().length > 2000) return "Las características y beneficios son demasiado largos.";
  if (draft.answers.trim().length > 2000) return "Las respuestas para el comprador son demasiado largas.";
  return "";
}
