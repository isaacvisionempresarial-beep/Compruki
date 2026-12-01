import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { readWhatsAppConnection } from "@/server/whatsapp/connection";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { MetaApiError } from "@/server/whatsapp/meta-client";
import {
  emptyWhatsAppActionState,
  type WhatsAppActionState,
} from "@/server/whatsapp-actions-types";
import { failWhatsAppVerifyGraph, runWhatsAppVerifyGraph } from "@/server/whatsapp-actions-verify-run";

export async function verifyWhatsAppConnectionAction(
  _state: WhatsAppActionState,
  _formData: FormData,
): Promise<WhatsAppActionState> {
  const access = await assertPanelAccess();
  if (!access) return { ...emptyWhatsAppActionState(), error: "Tu sesión no permite verificar WhatsApp." };
  if (!hasPermission(access, "whatsapp_manage")) {
    return { ...emptyWhatsAppActionState(), error: "Tu rol no permite verificar WhatsApp." };
  }

  if (!metaWaConfigured()) {
    const connection = await readWhatsAppConnection(access.tenantId);
    return {
      ...emptyWhatsAppActionState(),
      error: "Faltan META_WA_* en Railway (token, phone number id, verify token, app secret).",
      connection,
    };
  }

  try {
    return await runWhatsAppVerifyGraph(access.tenantId, requireMetaWaEnv());
  } catch (error) {
    const message =
      error instanceof MetaApiError
        ? error.message
        : error instanceof Error
          ? error.message
          : "No se pudo verificar con Meta.";
    return { ...emptyWhatsAppActionState(), ...(await failWhatsAppVerifyGraph(access.tenantId, message)) };
  }
}