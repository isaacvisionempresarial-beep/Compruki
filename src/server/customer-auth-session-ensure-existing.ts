import type { User } from "@supabase/supabase-js";
import { createAdminSupabase } from "@/lib/supabase/admin";
import type { CustomerProfile } from "@/server/customer-auth-types";

export async function findCustomerProfile(user: User, displayName: string): Promise<CustomerProfile | null> {
  const { data: existing } = await createAdminSupabase().from("customer_profiles").select("user_id, tenant_id, display_name, phone, email_order_updates").eq("user_id", user.id).maybeSingle();
  if (!existing?.user_id) return null;
  return {
    userId: user.id, tenantId: String(existing.tenant_id), displayName: String(existing.display_name ?? displayName),
    phone: String(existing.phone ?? ""), emailOrderUpdates: existing.email_order_updates !== false, email: user.email ?? "",
  };
}
