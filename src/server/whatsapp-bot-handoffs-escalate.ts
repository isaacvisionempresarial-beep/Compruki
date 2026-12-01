import { createFollowup } from "@/server/followups";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";

export async function escalateToCrm(
  tenantId: string,
  phone: string,
  customerName: string,
  lastBody: string,
) {
  await createFollowup({
    phone,
    customerName,
    orderNumber: "",
    note: `Bot WA · handoff tras espera. Último mensaje: ${lastBody.slice(0, 180)}`,
    stage: "contactar",
    assignedTo: "",
    dueAt: new Date().toISOString().slice(0, 10),
    priority: "high",
    createdBy: BOT_ACTOR,
  }).catch(() => undefined);
  void tenantId;
}
