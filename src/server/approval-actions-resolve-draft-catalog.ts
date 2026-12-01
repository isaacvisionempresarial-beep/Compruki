import { revalidatePath } from "next/cache";
import { applyApprovedContentDraft } from "@/server/catalog-store";
import type { PendingContentDraftRow } from "@/server/approval-actions-resolve-draft-persist";
import { revertContentDraftToPending } from "@/server/approval-actions-resolve-draft-persist";

export async function applyResolvedDraftToCatalog(
  draft: PendingContentDraftRow,
  title: string,
  body: string,
  cta: string,
  actorName: string,
  tenantId: string,
  id: string,
): Promise<{ error: string | null; applyNote: string }> {
  const channel = String(draft.channel) as "ficha" | "anuncio" | "whatsapp";
  const applied = await applyApprovedContentDraft(
    {
      sku: String(draft.product_sku),
      channel,
      title,
      body,
      cta,
    },
    actorName,
  );
  if (applied.error) {
    await revertContentDraftToPending(tenantId, id);
    return {
      error: `Aprobado en bandeja falló al escribir catálogo: ${applied.error}`,
      applyNote: "",
    };
  }
  const applyNote = !applied.applied
    ? "El catálogo ya tenía ese texto."
    : channel === "ficha"
      ? "Aplicado a título y descripción."
      : channel === "anuncio"
        ? "Aplicado a destacados."
        : "Aplicado a respuestas / WhatsApp.";
  const fullNote = `${applyNote} El precio y la publicación no cambiaron.`;
  if (applied.applied) {
    revalidatePath("/panel/catalogo");
    revalidatePath(`/panel/catalogo/${encodeURIComponent(String(draft.product_sku))}`);
    revalidatePath("/tienda");
  }
  return { error: null, applyNote: fullNote };
}