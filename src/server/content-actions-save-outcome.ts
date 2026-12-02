import { revalidatePath } from "next/cache";
import type { saveContentDraft } from "@/server/agent-content";
import { recordAgentRun } from "@/server/agent-runs";
import type { parseSaveContentDraftInput } from "@/server/content-actions-save-input";
import type { SaveDraftState } from "@/server/content-actions-types";
export async function saveDraftOutcome(input: ReturnType<typeof parseSaveContentDraftInput>, result: Awaited<ReturnType<typeof saveContentDraft>>, by: { createdBy: string; actorName: string }): Promise<SaveDraftState> {
  const { sku, channel } = input; if (result.error || !result.draft) {
    await recordAgentRun({ agentId: "AG-03", status: "failed", summary: `Guardar borrador falló · ${sku || "sin SKU"} · ${channel || "sin canal"} · ${result.error ?? "error"}`, ...by });
    return { error: result.error ?? "No se pudo guardar el borrador.", message: null };
  }
  const { channel: savedChannel, productSku } = result.draft;
  await recordAgentRun({ agentId: "AG-03", status: "succeeded", ...by, summary: `Borrador guardado · pendiente revisión humana · no se publicó · el precio no cambió · ${productSku} · ${savedChannel}` });
  revalidatePath("/panel/agentes"); revalidatePath("/panel"); return { error: null, message: `Borrador ${savedChannel} guardado para ${productSku}. Quedó en Pendientes humanos. No se publicó. El precio no cambió.` };
}
