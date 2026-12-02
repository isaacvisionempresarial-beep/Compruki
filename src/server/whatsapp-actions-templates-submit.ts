import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { metaWaConfigured } from "@/server/whatsapp/env";
import { emptyWhatsAppActionState, type WhatsAppActionState } from "@/server/whatsapp-actions-types";
import { runTemplateSubmit } from "@/server/whatsapp-actions-templates-submit-run";

export async function submitWhatsAppTemplateAction(_state: WhatsAppActionState, formData: FormData): Promise<WhatsAppActionState> {
  const access = await assertPanelAccess(), denied = (error: string): WhatsAppActionState => ({ ...emptyWhatsAppActionState(), error });
  if (!access) return denied("Sin sesión.");
  if (!hasPermission(access, "whatsapp_manage")) return denied("Tu rol no permite crear plantillas.");
  if (!metaWaConfigured()) return denied("Faltan META_WA_* en Railway.");
  return runTemplateSubmit(access.tenantId, formData);
}
