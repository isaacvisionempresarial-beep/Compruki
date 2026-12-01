import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { createWhatsAppTemplate, listWhatsAppTemplates } from "@/server/whatsapp/meta-client";
import { loadManagedTemplates } from "@/server/whatsapp-actions-load";
import { parseWhatsAppTemplateForm } from "@/server/whatsapp-actions-templates-parse";
import { whatsAppTemplatesPanelState } from "@/server/whatsapp-actions-templates-refresh";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";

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
    const templates = await listWhatsAppTemplates(env).catch(() => []);
    const [connection, recent] = await Promise.all([
      readWhatsAppConnection(access.tenantId),
      listRecentWhatsAppMessages(access.tenantId, 25),
    ]);
    return {
      error: null,
      ok: `Plantilla «${created.name}» enviada a Meta (pendiente de aprobación).`,
      connection,
      templates,
      recent,
    };
  } catch (error) {
    const templates = await loadManagedTemplates();
    return {
      error: error instanceof Error ? error.message : "No se pudo enviar la plantilla a Meta.",
      ok: null,
      connection: await readWhatsAppConnection(access.tenantId),
      templates,
      recent: await listRecentWhatsAppMessages(access.tenantId, 25),
    };
  }
}