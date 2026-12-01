import { createAdminSupabase } from "@/lib/supabase/admin";
import type { RegisteredStoreAccount } from "@/server/customer-auth-types";
import { mapRegisteredStoreAccounts } from "@/server/customer-auth-accounts-map";

/** Cuentas de comprador (Auth), con o sin pedidos. Excluye miembros del panel. */
export async function listRegisteredStoreAccounts(): Promise<RegisteredStoreAccount[]> {
  const supabase = createAdminSupabase();
  const [{ data: memberships }, { data: authPage }, { data: profiles }, ordersModule] = await Promise.all([
    supabase.from("memberships").select("user_id"),
    supabase.auth.admin.listUsers({ page: 1, perPage: 200 }),
    supabase.from("customer_profiles").select("user_id, display_name, phone, email_order_updates, created_at"),
    import("@/server/order-store").then((mod) => mod.listOrders()),
  ]);

  const memberIds = new Set((memberships ?? []).map((row) => String(row.user_id)));
  const profileByUser = new Map(
    (profiles ?? []).map((row) => [
      String(row.user_id),
      {
        displayName: String(row.display_name ?? ""),
        phone: String(row.phone ?? ""),
        emailOrderUpdates: row.email_order_updates !== false,
        createdAt: String(row.created_at ?? ""),
      },
    ]),
  );

  const orderCountByUser = new Map<string, number>();
  for (const order of ordersModule) {
    if (!order.customerUserId) continue;
    orderCountByUser.set(order.customerUserId, (orderCountByUser.get(order.customerUserId) ?? 0) + 1);
  }

  return mapRegisteredStoreAccounts({
    users: authPage.users ?? [],
    memberIds,
    profileByUser,
    orderCountByUser,
  });
}
