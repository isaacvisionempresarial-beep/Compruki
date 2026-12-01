import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { readWhatsAppConnection } from "@/server/whatsapp/connection";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { whatsAppTemplatesPanelState } from "@/server/whatsapp-actions-templates-refresh";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

export { submitWhatsAppTemplateAction } from "@/server/whatsapp-actions-templates-submit";

export async function refreshWhatsAppTemplatesAction(
  _state: WhatsAppActionState,
  _formData: FormData,
): Promise<WhatsAppActionState> {
  const access = await assertPanelAccess();
  if (!access) return { ...emptyWhatsAppActionState(), error: "Sin sesión." };
  if (!hasPermission(access, "whatsapp_manage")) {
    return { ...emptyWhatsAppActionState(), error: "Tu rol no permite administrar plantillas." };
  }
  if (!metaWaConfigured()) {
    return { ...emptyWhatsAppActionState(), error: "Faltan META_WA_* en Railway." };
  }
  try {
    return await whatsAppTemplatesPanelState(access.tenantId, requireMetaWaEnv());
  } catch (error) {
    return {
      ...emptyWhatsAppActionState(),
      error: error instanceof Error ? error.message : "No se pudieron listar plantillas.",
      connection: await readWhatsAppConnection(access.tenantId),
    };
  }
}
