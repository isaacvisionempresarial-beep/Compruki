import { upsertWhatsAppConnection } from "@/server/whatsapp/connection";
import type { MetaWaEnv } from "@/server/whatsapp/env";
import type { verifyMetaPhone } from "@/server/whatsapp/meta-client";
export async function saveVerifiedWhatsAppConnection(tenantId: string, env: MetaWaEnv, verified: Awaited<ReturnType<typeof verifyMetaPhone>>, inboundNote: string, inboundWarn: string) {
  await upsertWhatsAppConnection(tenantId, {
    status: "verificada", phoneNumberId: verified.phoneNumberId, businessAccountId: env.businessAccountId,
    displayPhoneNumber: verified.displayPhoneNumber, verifiedName: verified.verifiedName,
    qualityRating: verified.qualityRating, touchChecked: true, lastError: inboundWarn,
    detail: `Número verificado con Graph API. ${inboundNote}`,
  });
}
