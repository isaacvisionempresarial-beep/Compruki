import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { readWhatsAppConnection } from "@/server/whatsapp/connection";
import { metaWaConfigured } from "@/server/whatsapp/env";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";
import { dispatchWhatsAppTestSend } from "@/server/whatsapp-actions-send-dispatch";
import { readWhatsAppTestSendForm } from "@/server/whatsapp-actions-send-form";

export async function sendWhatsAppTestAction(
  _state: WhatsAppActionState,
  formData: FormData,
): Promise<WhatsAppActionState> {
  const access = await assertPanelAccess();
  if (!access) return { ...emptyWhatsAppActionState(), error: "Tu sesión no permite enviar WhatsApp." };
  if (!hasPermission(access, "whatsapp_manage")) {
    return { ...emptyWhatsAppActionState(), error: "Tu rol no permite enviar WhatsApp." };
  }

  if (!metaWaConfigured()) {
    return {
      ...emptyWhatsAppActionState(),
      error: "Faltan META_WA_* en Railway.",
      connection: await readWhatsAppConnection(access.tenantId),
    };
  }

  const { phone, mode, body, templateName, language, templateValues } =
    readWhatsAppTestSendForm(formData);

  if (!phone) {
    return {
      ...emptyWhatsAppActionState(),
      error: "Celular inválido. Usa dígitos con indicativo (ej. 57300…).",
      connection: await readWhatsAppConnection(access.tenantId),
    };
  }

  return dispatchWhatsAppTestSend(
    access.tenantId,
    access.actorName,
    phone,
    mode,
    body,
    templateName,
    language,
    templateValues,
  );
}
