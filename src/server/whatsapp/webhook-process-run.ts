import { upsertWhatsAppConnection } from "@/server/whatsapp/connection";
import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import { buildWebhookConnectionDetail } from "@/server/whatsapp/webhook-process-run-detail";
import { accumulateWebhookEvents } from "@/server/whatsapp/webhook-process-run-loop";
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
  const { inbound, statuses, templateEvents, templateNotes } = await accumulateWebhookEvents(
    tenantId,
    payload,
  );

  const { receivedSomething, detail } = buildWebhookConnectionDetail({
    inbound,
    statuses,
    templateEvents,
    templateNotes,
  });
  await upsertWhatsAppConnection(tenantId, {
    status: "verificada",
    touchInbound: inbound > 0,
    touchChecked: true,
    detail,
    lastError: "",
  });

  return {
    accepted: true,
    inbound,
    statuses,
    ignored: !receivedSomething,
  };
}
