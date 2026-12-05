import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { normalizeWaPhone } from "@/server/whatsapp/connection";
import { advancePipelineOnCustomerReply } from "@/server/followups-pipeline-advance";
import { createInboundLead, hasOpenInboundFollowup } from "@/server/followups-pipeline-lead-store";

/** Primer contacto WA → Lead. Si ya había seguimiento y responde → Negociación. */
export async function ensureLeadFromInbound(input: {
  tenantId: string;
  phone: string;
  customerName?: string;
  preview?: string;
}): Promise<{ created: boolean }> {
  const phone = normalizeCrmPhone(input.phone);
  const waPhone = normalizeWaPhone(input.phone) || phone;
  if (phone.length < 7 && (!waPhone || waPhone.length < 7)) return { created: false };
  try {
    const leadPhone = phone.length >= 7 ? phone : waPhone;
    const existing = await hasOpenInboundFollowup(input.tenantId, phone, waPhone);
    if (!existing) {
      const created = await createInboundLead(leadPhone, input.customerName, input.preview);
      return { created };
    }
    await advancePipelineOnCustomerReply({ tenantId: input.tenantId, phone: leadPhone }).catch(() => undefined);
    return { created: false };
  } catch {
    return { created: false };
  }
}
