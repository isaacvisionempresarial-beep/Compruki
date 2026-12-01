import { createAdminSupabase } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import type { MembershipRow } from "@/server/panel-auth-types";
import type { User } from "@supabase/supabase-js";

/** Busca la membresía del usuario (cliente Auth, luego admin/legacy). */
export async function loadMembershipForUser(user: User): Promise<MembershipRow | null> {
  const supabase = await createServerSupabase();
  let data: MembershipRow | null = null;

  const withRoleId = await supabase
    .from("memberships")
    .select("role, role_id, tenant_id, tenants(id, name, slug)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();
  if (!withRoleId.error && withRoleId.data) {
    data = withRoleId.data as MembershipRow;
  } else {
    const legacy = await supabase
      .from("memberships")
      .select("role, tenant_id, tenants(id, name, slug)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (!legacy.error && legacy.data) {
      data = { ...(legacy.data as Omit<MembershipRow, "role_id">), role_id: null };
    }
  }

  if (!data) {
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
        data = adminRow.data as MembershipRow;
      } else {
        const adminLegacy = await admin
          .from("memberships")
          .select("role, tenant_id, tenants(id, name, slug)")
          .eq("user_id", user.id)
          .order("created_at", { ascending: true })
          .limit(1)
          .maybeSingle();
        if (!adminLegacy.error && adminLegacy.data) {
          data = { ...(adminLegacy.data as Omit<MembershipRow, "role_id">), role_id: null };
        }
      }
    } catch {
      /* sin service role / sin tablas */
    }
  }

  return data;
}
