import { createAdminSupabase } from "@/lib/supabase/admin";

export type PushSubscriptionRecord = {
  id: string;
  tenantId: string;
  userId: string;
  endpoint: string;
  p256dh: string;
  auth: string;
};

export type BrowserPushSubscription = {
  endpoint: string;
  keys?: { p256dh?: string; auth?: string };
};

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

export async function upsertPushSubscription(input: {
  tenantId: string;
  userId: string;
  subscription: BrowserPushSubscription;
  userAgent?: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const endpoint = input.subscription.endpoint?.trim() || "";
  const p256dh = input.subscription.keys?.p256dh?.trim() || "";
  const auth = input.subscription.keys?.auth?.trim() || "";
  if (!endpoint || !p256dh || !auth) {
    return { ok: false, error: "Suscripción incompleta." };
  }

  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  const { error } = await supabase.from("panel_push_subscriptions").upsert(
    {
      tenant_id: input.tenantId,
      user_id: input.userId,
      endpoint,
      p256dh,
      auth,
      user_agent: (input.userAgent || "").slice(0, 280),
      last_seen_at: now,
    },
    { onConflict: "endpoint" },
  );

  if (error) {
    if (missingPushTable(error.message)) {
      return { ok: false, error: "Falta la migración 027_panel_push_subscriptions.sql." };
    }
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function deletePushSubscription(input: {
  tenantId: string;
  userId: string;
  endpoint: string;
}): Promise<void> {
  const endpoint = input.endpoint.trim();
  if (!endpoint) return;
  const supabase = createAdminSupabase();
  await supabase
    .from("panel_push_subscriptions")
    .delete()
    .eq("tenant_id", input.tenantId)
    .eq("user_id", input.userId)
    .eq("endpoint", endpoint);
}

export async function deletePushSubscriptionByEndpoint(endpoint: string): Promise<void> {
  const value = endpoint.trim();
  if (!value) return;
  const supabase = createAdminSupabase();
  await supabase.from("panel_push_subscriptions").delete().eq("endpoint", value);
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
