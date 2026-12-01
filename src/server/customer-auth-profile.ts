import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { customerProfileInsertRow, customerProfilePatchRow } from "@/server/customer-auth-profile-row";

export async function updateCustomerProfile(userId: string, patch: { displayName?: string; phone?: string; emailOrderUpdates?: boolean }) {
  const supabase = createAdminSupabase(), row = customerProfilePatchRow(patch);
  const { data, error } = await supabase.from("customer_profiles").update(row).eq("user_id", userId).select("user_id, phone").maybeSingle();
  if (error) return { error: error.message };
  if (!data?.user_id) {
    const { error: upsertError } = await supabase.from("customer_profiles").upsert(customerProfileInsertRow(userId, await getPilotTenantId(), row), { onConflict: "user_id" });
    if (upsertError) return { error: upsertError.message };
  }
  return { error: null };
}

export { probeCustomerProfilesTable } from "@/server/customer-auth-profile-probe";
