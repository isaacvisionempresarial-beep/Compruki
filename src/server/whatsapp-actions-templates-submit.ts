import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { createWhatsAppTemplate } from "@/server/whatsapp/meta-client";
import { parseWhatsAppTemplateForm } from "@/server/whatsapp-actions-templates-parse";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";
import {
  buildTemplateSubmitError,
  buildTemplateSubmitSuccess,
} from "@/server/whatsapp-actions-templates-submit-result";

export async function submitWhatsAppTemplateAction(
  _state: WhatsAppActionState,
  formData: FormData,
): Promise<WhatsAppActionState> {
  const access = await assertPanelAccess();
  if (!access) return { ...emptyWhatsAppActionState(), error: "Sin sesión." };
  if (!hasPermission(access, "whatsapp_manage")) {
    return { ...emptyWhatsAppActionState(), error: "Tu rol no permite crear plantillas." };
  }
  if (!metaWaConfigured()) {
    return { ...emptyWhatsAppActionState(), error: "Faltan META_WA_* en Railway." };
  }

  const parsed = parseWhatsAppTemplateForm(formData);

  try {
    const env = requireMetaWaEnv();
    const created = await createWhatsAppTemplate(env, parsed);
    return buildTemplateSubmitSuccess({
      tenantId: access.tenantId,
      env,
      createdName: created.name,
    });
  } catch (error) {
    return buildTemplateSubmitError(access.tenantId, error);
  }
}
