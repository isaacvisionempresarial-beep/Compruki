import type { User } from "@supabase/supabase-js";
import { createAdminSupabase } from "@/lib/supabase/admin";
import type { CustomerProfile } from "@/server/customer-auth-types";
import { getPilotTenantId } from "@/server/tenant";

export async function createCustomerProfile(user: User, displayName: string): Promise<CustomerProfile> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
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
