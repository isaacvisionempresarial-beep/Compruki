import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { normalizeWaPhone } from "@/server/whatsapp/connection";
import { advancePipelineOnCustomerReply } from "@/server/followups-pipeline-advance";
import { createInboundLead, hasOpenInboundFollowup } from "@/server/followups-pipeline-lead-store";

/** Crea Lead solo si no hay seguimiento abierto para ese celular (webhook Inbox → CRM). */
export async function ensureLeadFromInbound(input: { tenantId: string; phone: string; customerName?: string; preview?: string }): Promise<{ created: boolean }> {
  const phone = normalizeCrmPhone(input.phone), waPhone = normalizeWaPhone(input.phone) || phone;
  if (phone.length < 7 && (!waPhone || waPhone.length < 7)) return { created: false };
  try {
    const existing = await hasOpenInboundFollowup(input.tenantId, phone, waPhone), leadPhone = phone.length >= 7 ? phone : waPhone;
    await advancePipelineOnCustomerReply({ tenantId: input.tenantId, phone: leadPhone }).catch(() => undefined);
    return existing ? { created: false } : { created: await createInboundLead(leadPhone, input.customerName, input.preview) };
  } catch { return { created: false }; }
}
