import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
  upsertWhatsAppConnection,
} from "@/server/whatsapp/connection";
import type { MetaWaEnv } from "@/server/whatsapp/env";
import { listWhatsAppTemplates, verifyMetaPhone } from "@/server/whatsapp/meta-client";
import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";
import { ensureVerifiedWhatsAppInbound } from "@/server/whatsapp-actions-verify-run-inbound";

export { failWhatsAppVerifyGraph } from "@/server/whatsapp-actions-verify-run-fail";

export async function runWhatsAppVerifyGraph(
  tenantId: string,
  env: MetaWaEnv,
): Promise<WhatsAppActionState> {
  const verified = await verifyMetaPhone(env);
  const { inboundNote, inboundWarn } = await ensureVerifiedWhatsAppInbound(env);
  await upsertWhatsAppConnection(tenantId, {
    status: "verificada",
    phoneNumberId: verified.phoneNumberId,
    businessAccountId: env.businessAccountId,
    displayPhoneNumber: verified.displayPhoneNumber,
    verifiedName: verified.verifiedName,
    qualityRating: verified.qualityRating,
    touchChecked: true,
    lastError: inboundWarn,
    detail: `Número verificado con Graph API. ${inboundNote}`,
  });

  let templates: WhatsAppActionState["templates"] = [];
  try {
    templates = await listWhatsAppTemplates(env);
  } catch {
    templates = [];
  }

  const [connection, recent] = await Promise.all([
    readWhatsAppConnection(tenantId),
    listRecentWhatsAppMessages(tenantId, 25),
  ]);
  return {
    error: null,
    ok: `Verificado: ${verified.displayPhoneNumber || verified.phoneNumberId}${verified.verifiedName ? ` · ${verified.verifiedName}` : ""}`,
    connection,
    templates,
    recent,
  };
}
