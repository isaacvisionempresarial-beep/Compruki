import type { User } from "@supabase/supabase-js";
import { createAdminSupabase } from "@/lib/supabase/admin";
import type { CustomerProfile } from "@/server/customer-auth-types";
import { userHasPanelMembership } from "@/server/customer-auth-session-membership";
import { getPilotTenantId } from "@/server/tenant";

export async function ensureCustomerProfile(user: User): Promise<CustomerProfile | null> {
  if (await userHasPanelMembership(user.id)) return null;

  const tenantId = await getPilotTenantId();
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

  const { error } = await supabase.from("customer_profiles").upsert(
    {
      user_id: user.id,
      tenant_id: tenantId,
      display_name: displayName.replace(/\s+/g, " ").slice(0, 80),
      phone: "",
      email_order_updates: true,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );

  if (error) {
    if (error.message.includes("schema cache") || error.message.includes("does not exist")) {
      return {
        userId: user.id,
        tenantId,
        displayName: displayName.replace(/\s+/g, " ").slice(0, 80),
        phone: "",
        emailOrderUpdates: true,
        email: user.email ?? "",
      };
    }
    throw new Error(`No se pudo crear el perfil de comprador: ${error.message}`);
  }

  return {
    userId: user.id,
    tenantId,
    displayName: displayName.replace(/\s+/g, " ").slice(0, 80),
    phone: "",
    emailOrderUpdates: true,
    email: user.email ?? "",
  };
}
