import { createAdminSupabase } from "@/lib/supabase/admin";
import type { MembershipRow } from "@/server/panel-auth-types";
import type { User } from "@supabase/supabase-js";

/** Fallback con service role cuando el cliente Auth no ve membresía. */
export async function loadMembershipViaAdmin(user: User): Promise<MembershipRow | null> {
  try {
    const admin = createAdminSupabase();
    const adminRow = await admin
      .from("memberships")
      .select("role, role_id, tenant_id, tenants(id, name, slug)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (!adminRow.error && adminRow.data) {
      return adminRow.data as MembershipRow;
    }
    const adminLegacy = await admin
      .from("memberships")
      .select("role, tenant_id, tenants(id, name, slug)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (!adminLegacy.error && adminLegacy.data) {
      return { ...(adminLegacy.data as Omit<MembershipRow, "role_id">), role_id: null };
    }
  } catch {
    /* sin service role / sin tablas */
  }
  return null;
}
