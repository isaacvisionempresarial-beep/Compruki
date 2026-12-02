import { createAdminSupabase } from "@/lib/supabase/admin";

export async function probeWhatsAppTables(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase().from("whatsapp_connections").select("id").limit(1);
    return !error;
  } catch { return false; }
}
