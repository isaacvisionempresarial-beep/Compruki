import { sendNotification } from "web-push";
import { deletePushSubscriptionByEndpoint } from "@/server/push/subscriptions";
import type { PanelPushPayload } from "@/server/push/send-types";

export async function deliverPushToSubscription(
  row: { endpoint: string; p256dh: string; auth: string },
  body: string,
  payload: PanelPushPayload,
): Promise<boolean> {
  try {
    await sendNotification(
      {
        endpoint: row.endpoint,
        keys: { p256dh: row.p256dh, auth: row.auth },
      },
      body,
      { TTL: 60 * 60, urgency: payload.kind === "order_incidencia" ? "high" : "normal" },
    );
    return true;
  } catch (error) {
    const status =
      error && typeof error === "object" && "statusCode" in error
        ? Number((error as { statusCode?: number }).statusCode)
        : 0;
    if (status === 404 || status === 410) {
      await deletePushSubscriptionByEndpoint(row.endpoint);
    }
    return false;
  }
}
