import { listRecentWhatsAppMessages, readWhatsAppConnection } from "@/server/whatsapp/connection";
import type { MetaWaEnv } from "@/server/whatsapp/env";
import { listWhatsAppTemplates, verifyMetaPhone } from "@/server/whatsapp/meta-client";
import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";
import { ensureVerifiedWhatsAppInbound } from "@/server/whatsapp-actions-verify-run-inbound";
import { saveVerifiedWhatsAppConnection } from "@/server/whatsapp-actions-verify-run-save";
export { failWhatsAppVerifyGraph } from "@/server/whatsapp-actions-verify-run-fail";
export async function runWhatsAppVerifyGraph(tenantId: string, env: MetaWaEnv): Promise<WhatsAppActionState> {
  const verified = await verifyMetaPhone(env); const { inboundNote, inboundWarn } = await ensureVerifiedWhatsAppInbound(env);
  await saveVerifiedWhatsAppConnection(tenantId, env, verified, inboundNote, inboundWarn);
  const templates: WhatsAppActionState["templates"] = await listWhatsAppTemplates(env).catch(() => []);
  const [connection, recent] = await Promise.all([readWhatsAppConnection(tenantId), listRecentWhatsAppMessages(tenantId, 25)]);
  return { error: null, ok: `Verificado: ${verified.displayPhoneNumber || verified.phoneNumberId}${verified.verifiedName ? ` · ${verified.verifiedName}` : ""}`, connection, templates, recent };
}
