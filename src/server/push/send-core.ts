import { sendNotification, setVapidDetails } from "web-push";
import {
  pushVapidConfigured,
  pushVapidPrivateKey,
  pushVapidPublicKey,
  pushVapidSubject,
} from "@/server/push/env";
import {
  deletePushSubscriptionByEndpoint,
  listTenantPushSubscriptions,
} from "@/server/push/subscriptions";
import { takePublicAttempt } from "@/server/public-guard";
import type { PanelPushPayload } from "@/server/push/send-types";

const WA_THROTTLE_MS = 45_000;

/** true = no enviar (ya hubo aviso reciente). Usa rate compartido 016 si está disponible. */
export async function shouldThrottleWhatsApp(tenantId: string, phone: string) {
  const allowed = await takePublicAttempt("panel-push-wa", `${tenantId}:${phone}`, {
    limit: 1,
    windowMs: WA_THROTTLE_MS,
  });
  return !allowed;
}

function ensureVapid() {
  if (!pushVapidConfigured()) return false;
  setVapidDetails(pushVapidSubject(), pushVapidPublicKey(), pushVapidPrivateKey());
  return true;
}

async function deliverToTenant(
  tenantId: string,
  payload: PanelPushPayload,
  opts?: { excludeUserId?: string },
) {
  if (!ensureVapid()) return { sent: 0, skipped: true as const };

  const rows = await listTenantPushSubscriptions(tenantId);
  const targets = opts?.excludeUserId
    ? rows.filter((row) => row.userId !== opts.excludeUserId)
    : rows;
  if (targets.length === 0) return { sent: 0, skipped: false as const };

  const body = JSON.stringify({
    title: payload.title,
    body: payload.body,
    url: payload.url,
    tag: payload.tag || payload.kind,
    kind: payload.kind,
  });

  let sent = 0;
  await Promise.all(
    targets.map(async (row) => {
      try {
        await sendNotification(
          {
            endpoint: row.endpoint,
            keys: { p256dh: row.p256dh, auth: row.auth },
          },
          body,
          { TTL: 60 * 60, urgency: payload.kind === "order_incidencia" ? "high" : "normal" },
        );
        sent += 1;
      } catch (error) {
        const status =
          error && typeof error === "object" && "statusCode" in error
            ? Number((error as { statusCode?: number }).statusCode)
            : 0;
        if (status === 404 || status === 410) {
          await deletePushSubscriptionByEndpoint(row.endpoint);
        }
      }
    }),
  );

  return { sent, skipped: false as const };
}

/** Dispara push a todo el equipo del tenant (fire-and-forget desde callers). */
export async function notifyPanelPush(
  tenantId: string,
  payload: PanelPushPayload,
  opts?: { excludeUserId?: string },
) {
  try {
    return await deliverToTenant(tenantId, payload, opts);
  } catch {
    return { sent: 0, skipped: true as const };
  }
}