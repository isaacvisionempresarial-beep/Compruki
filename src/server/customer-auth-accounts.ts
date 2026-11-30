import { createAdminSupabase } from "@/lib/supabase/admin";
import type { RegisteredStoreAccount } from "@/server/customer-auth-types";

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

  const users = authPage.users ?? [];
  return users
    .filter((user) => !memberIds.has(user.id))
    .map((user) => {
      const profile = profileByUser.get(user.id);
      const identities = Array.isArray(user.identities) ? user.identities : [];
      const providersMeta = Array.isArray(user.app_metadata?.providers) ? user.app_metadata.providers : [];
      const provider =
        user.app_metadata?.provider === "google" ||
        providersMeta.includes("google") ||
        identities.some((item) => item.provider === "google")
          ? "Google"
          : "Correo";
      const metaName =
        (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()) ||
        (typeof user.user_metadata?.name === "string" && user.user_metadata.name.trim()) ||
        "";
      return {
        userId: user.id,
        email: user.email ?? "",
        displayName: (profile?.displayName || metaName || user.email?.split("@")[0] || "Cliente").trim(),
        phone: profile?.phone ?? "",
        provider,
        createdAt: profile?.createdAt || user.created_at || "",
        orderCount: orderCountByUser.get(user.id) ?? 0,
        emailOrderUpdates: profile?.emailOrderUpdates !== false,
      };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}