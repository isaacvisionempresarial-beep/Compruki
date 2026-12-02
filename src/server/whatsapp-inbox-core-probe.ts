import { createAdminSupabase } from "@/lib/supabase/admin";

export async function probeInboxTables(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase().from("whatsapp_conversations").select("id").limit(1);
    return !error;
  } catch { return false; }
}
