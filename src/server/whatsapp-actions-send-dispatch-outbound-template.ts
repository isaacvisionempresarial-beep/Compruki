import {
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { requireMetaWaEnv } from "@/server/whatsapp/env";
import { sendWhatsAppTemplate } from "@/server/whatsapp/meta-client";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

export async function sendTestOutboundTemplate(input: {
  tenantId: string;
  phone: string;
  templateName: string;
  language: string;
  templateValues: string[];
}): Promise<{ error: WhatsAppActionState } | { messageId: string; storedBody: string; messageType: string }> {
  const env = requireMetaWaEnv();
  if (!input.templateName) {
    return {
      error: {
        ...emptyWhatsAppActionState(),
        error: "Indica el nombre de la plantilla aprobada en Meta.",
        connection: await readWhatsAppConnection(input.tenantId),
      },
    };
  }
  const messageId = await sendWhatsAppTemplate(env, {
    toPhoneDigits: input.phone,
    templateName: input.templateName,
    language: input.language,
    bodyValues: input.templateValues,
  });
  return {
    messageId,
    storedBody: `Plantilla ${input.templateName} (${input.language})${input.templateValues.length ? `: ${input.templateValues.join(", ")}` : ""}`,
    messageType: "template",
  };
}
