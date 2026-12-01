"use server";

import { revalidatePath } from "next/cache";
import { saveContentDraft, type ContentChannel } from "@/server/agent-content";
import { recordAgentRun } from "@/server/agent-runs";
import type { SaveDraftState } from "@/server/content-actions-types";

type Access = { user: { id: string }; actorName: string };

export async function runSaveContentDraftAction(
  access: Access,
  formData: FormData,
): Promise<SaveDraftState> {
  const channel = String(formData.get("channel") ?? "") as ContentChannel;
  const sku = String(formData.get("sku") ?? "");
  const sourceRaw = String(formData.get("source") ?? "").trim();
  const result = await saveContentDraft({
    sku,
    channel,
    title: String(formData.get("title") ?? ""),
    body: String(formData.get("body") ?? ""),
    cta: String(formData.get("cta") ?? ""),
    source: sourceRaw === "openai" ? "openai" : "plantilla",
    createdBy: access.user.id,
    authorName: access.actorName,
  });

  if (result.error || !result.draft) {
    await recordAgentRun({
      agentId: "AG-03",
      status: "failed",
      summary: `Guardar borrador falló · ${sku || "sin SKU"} · ${channel || "sin canal"} · ${result.error ?? "error"}`,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    return { error: result.error ?? "No se pudo guardar el borrador.", message: null };
  }

  await recordAgentRun({
    agentId: "AG-03",
    status: "succeeded",
    summary: `Borrador guardado · pendiente revisión humana · no se publicó · el precio no cambió · ${result.draft.productSku} · ${result.draft.channel}`,
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  revalidatePath("/panel/agentes");
  revalidatePath("/panel");
  return {
    error: null,
    message: `Borrador ${result.draft.channel} guardado para ${result.draft.productSku}. Quedó en Pendientes humanos. No se publicó. El precio no cambió.`,
  };
}
