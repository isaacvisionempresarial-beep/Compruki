import { createAdminSupabase } from "@/lib/supabase/admin";
import { createFollowup } from "@/server/followups-mutate";
import { inboundLeadNote, inboundPhoneCandidates } from "@/server/followups-pipeline-lead-note";

export async function hasOpenInboundFollowup(tenantId: string, phone: string, waPhone: string): Promise<boolean> {
  const { data } = await createAdminSupabase().from("followup_tasks").select("id, phone").eq("tenant_id", tenantId).eq("status", "open").in("phone", inboundPhoneCandidates(phone, waPhone)).limit(1);
  return Boolean(data && data.length > 0);
}

export async function createInboundLead(phone: string, customerName?: string, preview?: string): Promise<boolean> {
  const result = await createFollowup({ phone, customerName: (customerName || "").trim().slice(0, 120), note: inboundLeadNote(preview), stage: "nuevo", priority: "normal", createdBy: "whatsapp-inbound" });
  return !result.error;
}
