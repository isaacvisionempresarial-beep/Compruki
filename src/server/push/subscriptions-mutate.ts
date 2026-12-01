import { createAdminSupabase } from "@/lib/supabase/admin";
import type { BrowserPushSubscription } from "@/server/push/subscriptions-types";

export {
  deletePushSubscription,
  deletePushSubscriptionByEndpoint,
} from "@/server/push/subscriptions-mutate-delete";

function missingPushTable(message: string) {
  return /panel_push_subscriptions|schema cache|does not exist/i.test(message);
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
