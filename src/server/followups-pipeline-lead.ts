import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { normalizeWaPhone } from "@/server/whatsapp/connection";
import { createFollowup } from "@/server/followups-mutate";
import { advancePipelineOnCustomerReply } from "@/server/followups-pipeline-advance";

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

  const candidates = new Set<string>();
  if (phone) candidates.add(phone);
  if (waPhone) {
    candidates.add(waPhone);
    if (waPhone.startsWith("57") && waPhone.length === 12) candidates.add(waPhone.slice(2));
    if (waPhone.length === 10 && waPhone.startsWith("3")) candidates.add(`57${waPhone}`);
  }

  try {
    const supabase = createAdminSupabase();
    const { data: existing } = await supabase
      .from("followup_tasks")
      .select("id, phone")
      .eq("tenant_id", input.tenantId)
      .eq("status", "open")
      .in("phone", [...candidates])
      .limit(1);

    await advancePipelineOnCustomerReply({
      tenantId: input.tenantId,
      phone: phone.length >= 7 ? phone : waPhone!,
    }).catch(() => undefined);

    if (existing && existing.length > 0) return { created: false };

    // No usar saludos cortos ("Hola", "Hols", etc.) como nota CRM permanente.
    const preview = (input.preview?.trim() || "").replace(/\s+/g, " ").slice(0, 400);
    const greetingOnly = /^(hola|hols|buenas|buen[oa]s?\s+d[ií]as?|hey|hi|ok|listo|si|sí)[\s!.?]*$/i.test(
      preview,
    );
    const note =
      !preview || preview.length < 8 || greetingOnly
        ? "Mensaje entrante por WhatsApp"
        : preview;
    const result = await createFollowup({
      phone: phone.length >= 7 ? phone : waPhone!,
      customerName: (input.customerName || "").trim().slice(0, 120),
      note,
      stage: "nuevo",
      priority: "normal",
      createdBy: "whatsapp-inbound",
    });
    return { created: !result.error };
  } catch {
    return { created: false };
  }
}