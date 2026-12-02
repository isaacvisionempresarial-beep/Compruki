import type { BrowserPushSubscription } from "@/server/push/subscriptions-types";
export function pushSubscriptionRow(input: { tenantId: string; userId: string; subscription: BrowserPushSubscription; userAgent?: string }) {
  const endpoint = input.subscription.endpoint?.trim() || ""; const p256dh = input.subscription.keys?.p256dh?.trim() || ""; const auth = input.subscription.keys?.auth?.trim() || "";
  if (!endpoint || !p256dh || !auth) return null;
  return { tenant_id: input.tenantId, user_id: input.userId, endpoint, p256dh, auth, user_agent: (input.userAgent || "").slice(0, 280), last_seen_at: new Date().toISOString() };
}
