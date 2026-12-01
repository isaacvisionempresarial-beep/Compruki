import type { User } from "@supabase/supabase-js";
import { createAdminSupabase } from "@/lib/supabase/admin";
import type { CustomerProfile } from "@/server/customer-auth-types";
import { userHasPanelMembership } from "@/server/customer-auth-session-membership";
import { createCustomerProfile } from "@/server/customer-auth-session-ensure-create";

export async function ensureCustomerProfile(user: User): Promise<CustomerProfile | null> {
  if (await userHasPanelMembership(user.id)) return null;

  const supabase = createAdminSupabase();
  const displayName =
    (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()) ||
    (typeof user.user_metadata?.name === "string" && user.user_metadata.name.trim()) ||
    user.email?.split("@")[0]?.trim() ||
    "Cliente";

  const { data: existing } = await supabase
    .from("customer_profiles")
    .select("user_id, tenant_id, display_name, phone, email_order_updates")
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing?.user_id) {
    return {
      userId: user.id,
      tenantId: String(existing.tenant_id),
      displayName: String(existing.display_name ?? displayName),
      phone: String(existing.phone ?? ""),
      emailOrderUpdates: existing.email_order_updates !== false,
      email: user.email ?? "",
    };
  }

  return createCustomerProfile(user, displayName);
}
