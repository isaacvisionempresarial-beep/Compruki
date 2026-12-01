import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import { processOneWebhookInboundMessage } from "@/server/whatsapp/webhook-process-inbound-one";

type WebhookValue = NonNullable<
  NonNullable<NonNullable<WebhookPayload["entry"]>[number]["changes"]>[number]["value"]
>;

export async function processWebhookInboundMessages(
  tenantId: string,
  value: WebhookValue | undefined,
): Promise<number> {
  if (!value) return 0;
  let inbound = 0;
  for (const message of value.messages || []) {
    if (await processOneWebhookInboundMessage(tenantId, value, message)) inbound += 1;
  }
  return inbound;
}
