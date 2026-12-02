import { createAdminSupabase } from "@/lib/supabase/admin";

/** Lee Auth, perfiles, membresías y pedidos; devuelve los índices para armar las cuentas. */
export async function loadRegisteredAccountSources() {
  const supabase = createAdminSupabase(), [{ data: memberships }, { data: authPage }, { data: profiles }, orders] = await Promise.all([
    supabase.from("memberships").select("user_id"), supabase.auth.admin.listUsers({ page: 1, perPage: 200 }),
    supabase.from("customer_profiles").select("user_id, display_name, phone, email_order_updates, created_at"),
    import("@/server/order-store").then((mod) => mod.listOrders()),
  ]);
  const profileByUser = new Map((profiles ?? []).map((row) => [String(row.user_id), {
    displayName: String(row.display_name ?? ""), phone: String(row.phone ?? ""), emailOrderUpdates: row.email_order_updates !== false, createdAt: String(row.created_at ?? ""),
  }]));
  const orderCountByUser = new Map<string, number>(); for (const { customerUserId: id } of orders) if (id) orderCountByUser.set(id, (orderCountByUser.get(id) ?? 0) + 1);
  return { users: authPage.users ?? [], memberIds: new Set((memberships ?? []).map((row) => String(row.user_id))), profileByUser, orderCountByUser };
}
