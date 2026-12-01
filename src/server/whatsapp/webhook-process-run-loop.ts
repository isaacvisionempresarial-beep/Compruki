import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import {
  formatTemplateStatusNote,
  isTemplateStatusChange,
  processWebhookDeliveryStatuses,
} from "@/server/whatsapp/webhook-process-statuses";
import { processWebhookInboundMessages } from "@/server/whatsapp/webhook-process-inbound";

export async function accumulateWebhookEvents(tenantId: string, payload: WebhookPayload) {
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

  return { inbound, statuses, templateEvents, templateNotes };
}
