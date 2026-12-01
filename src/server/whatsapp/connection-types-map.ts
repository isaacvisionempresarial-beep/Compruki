import { metaWaEnvSummary, readMetaWaEnv } from "@/server/whatsapp/env";
import type { ConnectionRow, WhatsAppConnectionState, WhatsAppConnectionStatus } from "@/server/whatsapp/connection-types";

export function mapConnectionRow(row: ConnectionRow | null): WhatsAppConnectionState {
  const env = metaWaEnvSummary();
  if (!row) {
    return {
      id: null,
      status: env.ready ? "configurada" : "sin_configurar",
      phoneNumberId: readMetaWaEnv().phoneNumberId || "",
      businessAccountId: readMetaWaEnv().businessAccountId || "",
      displayPhoneNumber: "",
      verifiedName: "",
      qualityRating: "",
      lastCheckedAt: null,
      lastInboundAt: null,
      lastError: "",
      detail: env.ready
        ? "Credenciales en Railway. Aún no se verificó el número con Meta."
        : "Faltan variables META_WA_* en Railway.",
      env,
    };
  }

  let status = row.status as WhatsAppConnectionStatus;
  if (!env.ready) status = "sin_configurar";
  else if (status === "sin_configurar") status = "configurada";

  return {
    id: row.id,
    status,
    phoneNumberId: row.phone_number_id || readMetaWaEnv().phoneNumberId || "",
    businessAccountId: row.business_account_id || readMetaWaEnv().businessAccountId || "",
    displayPhoneNumber: row.display_phone_number || "",
    verifiedName: row.verified_name || "",
    qualityRating: row.quality_rating || "",
    lastCheckedAt: row.last_checked_at,
    lastInboundAt: row.last_inbound_at,
    lastError: row.last_error || "",
    detail: row.detail || "",
    env,
  };
}
