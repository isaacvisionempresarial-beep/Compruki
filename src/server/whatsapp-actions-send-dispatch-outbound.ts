import {
  sendTestOutboundTemplate,
  sendTestOutboundText,
} from "@/server/whatsapp-actions-send-dispatch-outbound-text";
import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";

export { persistTestOutbound } from "@/server/whatsapp-actions-send-dispatch-outbound-persist";

export async function sendTestOutbound(input: {
  tenantId: string;
  actorName: string;
  phone: string;
  mode: string;
  body: string;
  templateName: string;
  language: string;
  templateValues: string[];
}): Promise<{ error: WhatsAppActionState } | { messageId: string; storedBody: string; messageType: string }> {
  if (input.mode === "template") {
    return sendTestOutboundTemplate({
      tenantId: input.tenantId,
      phone: input.phone,
      templateName: input.templateName,
      language: input.language,
      templateValues: input.templateValues,
    });
  }
  return sendTestOutboundText({
    tenantId: input.tenantId,
    phone: input.phone,
    body: input.body,
  });
}
