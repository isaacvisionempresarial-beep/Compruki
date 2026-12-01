import { createAdminSupabase } from "@/lib/supabase/admin";

export async function findOwnerRoleId(tenantId: string) {
  const { data } = await createAdminSupabase().from("panel_roles").select("id").eq("tenant_id", tenantId).eq("key", "owner").maybeSingle();
  return data?.id ?? null;
}

export async function countOwners(tenantId: string) {
  const admin = createAdminSupabase(), ownerRoleId = await findOwnerRoleId(tenantId);
  const countBy = (column: string, value: string) => admin.from("memberships").select("id", { count: "exact", head: true }).eq("tenant_id", tenantId).eq(column, value);
  if (ownerRoleId) {
    const { count } = await countBy("role_id", ownerRoleId);
    if (typeof count === "number") return count;
  }
  const { count } = await countBy("role", "owner");
  return count ?? 0;
}
