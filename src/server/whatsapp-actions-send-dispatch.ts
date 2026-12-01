import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";
import {
  persistTestOutbound,
  sendTestOutbound,
} from "@/server/whatsapp-actions-send-dispatch-outbound";
import {
  whatsAppTestSendFailure,
  whatsAppTestSendSuccess,
} from "@/server/whatsapp-actions-send-dispatch-result";

export async function dispatchWhatsAppTestSend(
  tenantId: string,
  actorName: string,
  phone: string,
  mode: string,
  body: string,
  templateName: string,
  language: string,
  templateValues: string[],
): Promise<WhatsAppActionState> {
  try {
    const sent = await sendTestOutbound({
      tenantId,
      actorName,
      phone,
      mode,
      body,
      templateName,
      language,
      templateValues,
    });
    if ("error" in sent) return sent.error;

    await persistTestOutbound({
      tenantId,
      actorName,
      phone,
      messageId: sent.messageId,
      storedBody: sent.storedBody,
      messageType: sent.messageType,
    });

    return whatsAppTestSendSuccess(tenantId, phone, sent.messageId);
  } catch (error) {
    return whatsAppTestSendFailure(tenantId, error);
  }
}
