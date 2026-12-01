import { upsertWhatsAppConnection } from "@/server/whatsapp/connection";
import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import {
  formatTemplateStatusNote,
  isTemplateStatusChange,
  processWebhookDeliveryStatuses,
} from "@/server/whatsapp/webhook-process-statuses";
import { processWebhookInboundMessages } from "@/server/whatsapp/webhook-process-inbound";
import { getPilotTenantId } from "@/server/tenant";

export async function processWhatsAppWebhook(payload: WebhookPayload): Promise<{
  accepted: boolean;
  inbound: number;
  statuses: number;
  ignored: boolean;
}> {
  if (payload.object !== "whatsapp_business_account") {
    return { accepted: true, inbound: 0, statuses: 0, ignored: true };
  }

  const tenantId = await getPilotTenantId();
  let inbound = 0;
  let statuses = 0;
  let templateEvents = 0;
  const templateNotes: string[] = [];

  for (const entry of payload.entry || []) {
    for (const change of entry.changes || []) {
      const value = change.value;
      if (!value) continue;

      if (isTemplateStatusChange(change)) {
        const note = formatTemplateStatusNote(change);
        if (note) templateNotes.push(note);
        templateEvents += 1;
        continue;
      }

      statuses += await processWebhookDeliveryStatuses(tenantId, value.statuses);
      inbound += await processWebhookInboundMessages(tenantId, value);
    }
  }

  const receivedSomething = inbound > 0 || statuses > 0 || templateEvents > 0;
  const detailParts = [
    receivedSomething
      ? `Webhook OK · entrantes ${inbound} · estados ${statuses}${
          templateEvents ? ` · plantillas ${templateEvents}` : ""
        }`
      : "Webhook recibido sin mensajes/estados",
    ...templateNotes.slice(0, 3),
    new Date().toISOString(),
  ];
  await upsertWhatsAppConnection(tenantId, {
    status: "verificada",
    touchInbound: inbound > 0,
    touchChecked: true,
    detail: detailParts.filter(Boolean).join(" · "),
    lastError: "",
  });

  return {
    accepted: true,
    inbound,
    statuses,
    ignored: !receivedSomething,
  };
}