import { escalateWhatsAppBotHandoff } from "@/server/whatsapp-bot-inbound-handoff-escalate";
import { retryWhatsAppBotHandoff } from "@/server/whatsapp-bot-inbound-handoff-retry";
import type { HandoffInProgressInput } from "@/server/whatsapp-bot-inbound-handoff-types";
import { sendWhatsAppBotHandoffWaitMessage } from "@/server/whatsapp-bot-inbound-handoff-wait";

/** Handoff en curso: reintentos hasta escalate a CRM. */
export async function handleWhatsAppBotHandoffInProgress(
  input: HandoffInProgressInput,
): Promise<{ handled: boolean; reason: string }> {
  const started = new Date(input.state.botHandoffStartedAt!).getTime();
  const elapsedMin = (Date.now() - started) / 60_000;
  if (elapsedMin >= input.settings.handoffEscalateMinutes) {
    return escalateWhatsAppBotHandoff({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      phone: input.state.phone,
      contactName: input.state.contactName,
      body: input.body,
    });
  }
  if (elapsedMin < input.settings.handoffRetryMinutes) {
    return retryWhatsAppBotHandoff({
      tenantId: input.tenantId,
      conversationId: input.conversationId,
      phone: input.state.phone,
      contactName: input.state.contactName,
      body: input.body,
    });
  }
  return sendWhatsAppBotHandoffWaitMessage({
    tenantId: input.tenantId,
    conversationId: input.conversationId,
  });
}
