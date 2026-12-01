"use server";

import { revalidatePath } from "next/cache";
import { saveContentDraft } from "@/server/agent-content";
import { recordAgentRun } from "@/server/agent-runs";
import { parseSaveContentDraftInput } from "@/server/content-actions-save-input";
import type { SaveDraftState } from "@/server/content-actions-types";

type Access = { user: { id: string }; actorName: string };

export async function runSaveContentDraftAction(access: Access, formData: FormData): Promise<SaveDraftState> {
  const input = parseSaveContentDraftInput(formData, access), { sku, channel } = input, by = { createdBy: access.user.id, actorName: access.actorName };
  const result = await saveContentDraft(input);
  if (result.error || !result.draft) {
    await recordAgentRun({ agentId: "AG-03", status: "failed", summary: `Guardar borrador falló · ${sku || "sin SKU"} · ${channel || "sin canal"} · ${result.error ?? "error"}`, ...by });
    return { error: result.error ?? "No se pudo guardar el borrador.", message: null };
  }
  const { channel: savedChannel, productSku } = result.draft;
  await recordAgentRun({ agentId: "AG-03", status: "succeeded", ...by, summary: `Borrador guardado · pendiente revisión humana · no se publicó · el precio no cambió · ${productSku} · ${savedChannel}` });
  revalidatePath("/panel/agentes"); revalidatePath("/panel");
  return { error: null, message: `Borrador ${savedChannel} guardado para ${productSku}. Quedó en Pendientes humanos. No se publicó. El precio no cambió.` };
}
