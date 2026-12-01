import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { listWhatsAppTemplates } from "@/server/whatsapp/meta-client";
import { loadManagedTemplates } from "@/server/whatsapp-actions-load";
import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";

export async function buildTemplateSubmitSuccess(input: {
  tenantId: string;
  env: Parameters<typeof listWhatsAppTemplates>[0];
  createdName: string;
}): Promise<WhatsAppActionState> {
  const templates = await listWhatsAppTemplates(input.env).catch(() => []);
  const [connection, recent] = await Promise.all([
    readWhatsAppConnection(input.tenantId),
    listRecentWhatsAppMessages(input.tenantId, 25),
  ]);
  return {
    error: null,
    ok: `Plantilla «${input.createdName}» enviada a Meta (pendiente de aprobación).`,
    connection,
    templates,
    recent,
  };
}

export async function buildTemplateSubmitError(
  tenantId: string,
  error: unknown,
): Promise<WhatsAppActionState> {
  const templates = await loadManagedTemplates();
  return {
    error: error instanceof Error ? error.message : "No se pudo enviar la plantilla a Meta.",
    ok: null,
    connection: await readWhatsAppConnection(tenantId),
    templates,
    recent: await listRecentWhatsAppMessages(tenantId, 25),
  };
}
