import { createServerSupabase } from "@/lib/supabase/server";
import { loadMembershipViaAdmin } from "@/server/panel-auth-access-session-membership-admin";
import type { MembershipRow } from "@/server/panel-auth-types";
import type { User } from "@supabase/supabase-js";

/** Busca la membresía del usuario (cliente Auth, luego admin/legacy). */
export async function loadMembershipForUser(user: User): Promise<MembershipRow | null> {
  const supabase = await createServerSupabase();
  const load = (select: string) => supabase.from("memberships").select(select).eq("user_id", user.id).order("created_at", { ascending: true }).limit(1).maybeSingle();
  const withRoleId = await load("role, role_id, tenant_id, tenants(id, name, slug)");
  if (!withRoleId.error && withRoleId.data) return withRoleId.data as unknown as MembershipRow;
  const legacy = await load("role, tenant_id, tenants(id, name, slug)");
  if (!legacy.error && legacy.data) return { ...(legacy.data as unknown as Omit<MembershipRow, "role_id">), role_id: null };
  return loadMembershipViaAdmin(user);
}
