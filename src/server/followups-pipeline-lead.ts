import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { normalizeWaPhone } from "@/server/whatsapp/connection";
import { createFollowup } from "@/server/followups-mutate";
import { advancePipelineOnCustomerReply } from "@/server/followups-pipeline-advance";
import { inboundLeadNote, inboundPhoneCandidates } from "@/server/followups-pipeline-lead-note";

/** Crea Lead solo si no hay seguimiento abierto para ese celular (webhook Inbox → CRM). */
export async function ensureLeadFromInbound(input: {
  tenantId: string;
  phone: string;
  customerName?: string;
  preview?: string;
}): Promise<{ created: boolean }> {
  const phone = normalizeCrmPhone(input.phone);
  const waPhone = normalizeWaPhone(input.phone) || phone;
  if (phone.length < 7 && (!waPhone || waPhone.length < 7)) return { created: false };

  const candidates = inboundPhoneCandidates(phone, waPhone);

  try {
    const supabase = createAdminSupabase();
    const { data: existing } = await supabase
      .from("followup_tasks")
      .select("id, phone")
      .eq("tenant_id", input.tenantId)
      .eq("status", "open")
      .in("phone", candidates)
      .limit(1);

    await advancePipelineOnCustomerReply({
      tenantId: input.tenantId,
      phone: phone.length >= 7 ? phone : waPhone!,
    }).catch(() => undefined);

    if (existing && existing.length > 0) return { created: false };

    const result = await createFollowup({
      phone: phone.length >= 7 ? phone : waPhone!,
      customerName: (input.customerName || "").trim().slice(0, 120),
      note: inboundLeadNote(input.preview),
      stage: "nuevo",
      priority: "normal",
      createdBy: "whatsapp-inbound",
    });
    return { created: !result.error };
  } catch {
    return { created: false };
  }
}
