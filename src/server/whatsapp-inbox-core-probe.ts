import { createAdminSupabase } from "@/lib/supabase/admin";

export async function probeInboxTables(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("whatsapp_conversations").select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}
