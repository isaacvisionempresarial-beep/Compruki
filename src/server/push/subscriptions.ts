import { createAdminSupabase } from "@/lib/supabase/admin";
import type { PushSubscriptionRecord } from "@/server/push/subscriptions-types";
import {
  deletePushSubscription,
  deletePushSubscriptionByEndpoint,
  upsertPushSubscription,
} from "@/server/push/subscriptions-mutate";

export type { BrowserPushSubscription, PushSubscriptionRecord } from "@/server/push/subscriptions-types";
export {
  deletePushSubscription,
  deletePushSubscriptionByEndpoint,
  upsertPushSubscription,
} from "@/server/push/subscriptions-mutate";

function missingPushTable(message: string) {
  return /panel_push_subscriptions|schema cache|does not exist/i.test(message);
}

export async function probePushSubscriptionsTable(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("panel_push_subscriptions").select("id").limit(1);
    if (!error) return true;
    return !missingPushTable(error.message);
  } catch {
    return false;
  }
}

export async function listTenantPushSubscriptions(
  tenantId: string,
): Promise<PushSubscriptionRecord[]> {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("panel_push_subscriptions")
    .select("id, tenant_id, user_id, endpoint, p256dh, auth")
    .eq("tenant_id", tenantId);

  if (error || !data) return [];
  return data.map((row) => ({
    id: String(row.id),
    tenantId: String(row.tenant_id),
    userId: String(row.user_id),
    endpoint: String(row.endpoint),
    p256dh: String(row.p256dh),
    auth: String(row.auth),
  }));
}

export async function userHasPushSubscription(
  tenantId: string,
  userId: string,
): Promise<boolean> {
  const supabase = createAdminSupabase();
  const { data, error } = await supabase
    .from("panel_push_subscriptions")
    .select("id")
    .eq("tenant_id", tenantId)
    .eq("user_id", userId)
    .limit(1)
    .maybeSingle();
  if (error) return false;
  return Boolean(data?.id);
}