import { createAdminSupabase } from "@/lib/supabase/admin";
export async function updateConversationAssignee(tenantId: string, conversationId: string, value: string): Promise<string | null> {
  const { data, error } = await createAdminSupabase().from("whatsapp_conversations").update({ assigned_to: value, updated_at: new Date().toISOString() }).eq("tenant_id", tenantId).eq("id", conversationId).select("phone").maybeSingle();
  if (error) throw new Error(error.message);
  return data?.phone ? String(data.phone) : null;
}
