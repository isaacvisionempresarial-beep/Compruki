import { createAdminSupabase } from "@/lib/supabase/admin";

export async function wantsEmailUpdates(userId: string | undefined) {
  if (!userId) return false;
  try {
    const { data, error } = await createAdminSupabase().from("customer_profiles").select("email_order_updates").eq("user_id", userId).maybeSingle();
    return error || !data ? true : data.email_order_updates !== false;
  } catch { return true; }
}
