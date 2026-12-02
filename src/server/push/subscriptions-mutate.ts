import { createAdminSupabase } from "@/lib/supabase/admin";
import type { BrowserPushSubscription } from "@/server/push/subscriptions-types";
import { pushSubscriptionRow } from "@/server/push/subscriptions-mutate-row";
export { deletePushSubscription, deletePushSubscriptionByEndpoint } from "@/server/push/subscriptions-mutate-delete";
const missingPushTable = (message: string) => /panel_push_subscriptions|schema cache|does not exist/i.test(message);
export async function upsertPushSubscription(input: { tenantId: string; userId: string; subscription: BrowserPushSubscription; userAgent?: string }): Promise<{ ok: true } | { ok: false; error: string }> {
  const row = pushSubscriptionRow(input);
  if (!row) return { ok: false, error: "Suscripción incompleta." };
  const { error } = await createAdminSupabase().from("panel_push_subscriptions").upsert(row, { onConflict: "endpoint" });
  if (error) return { ok: false, error: missingPushTable(error.message) ? "Falta la migración 027_panel_push_subscriptions.sql." : error.message };
  return { ok: true };
}
