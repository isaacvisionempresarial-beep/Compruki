import { createAdminSupabase } from "@/lib/supabase/admin";

/** True si existe la tabla customer_profiles (migración 017). */
export async function probeCustomerProfilesTable(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("customer_profiles").select("user_id").limit(1);
    if (!error) return true;
    return !(error.message.includes("schema cache") || error.message.includes("does not exist"));
  } catch {
    return false;
  }
}
