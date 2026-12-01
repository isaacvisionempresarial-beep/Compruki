import { createAdminSupabase } from "@/lib/supabase/admin";
import { BOT_ACTOR } from "@/server/whatsapp-bot-core";

export async function countBotSendsToday(tenantId: string) {
  const supabase = createAdminSupabase();
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const { count, error } = await supabase.from("whatsapp_messages")
    .select("id", { count: "exact", head: true })
    .eq("tenant_id", tenantId).eq("direction", "outbound").eq("created_by", BOT_ACTOR)
    .gte("created_at", start.toISOString());
  if (error) return 0;
  return count ?? 0;
}
