import { createAdminSupabase } from "@/lib/supabase/admin";

export async function probeOrdersIndexedColumns(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase().from("orders").select("id, status, customer_name, total, collected").limit(1);
    return !error || !/status|customer_name|schema cache|does not exist/i.test(error.message);
  } catch { return false; }
}
