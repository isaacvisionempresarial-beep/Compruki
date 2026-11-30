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

export type PanelPushKind = "whatsapp_inbound" | "order_new" | "order_incidencia";

export type PanelPushPayload = {
  title: string;
  body: string;
  url: string;
  tag?: string;
  kind: PanelPushKind;
};

const recentWaByPhone = new Map<string, number>();
const WA_THROTTLE_MS = 45_000;

function shouldThrottleWhatsApp(tenantId: string, phone: string) {
  const key = `${tenantId}:${phone}`;
  const now = Date.now();
  const prev = recentWaByPhone.get(key) ?? 0;
  if (now - prev < WA_THROTTLE_MS) return true;
  recentWaByPhone.set(key, now);
  if (recentWaByPhone.size > 500) {
    for (const [k, at] of recentWaByPhone) {
      if (now - at > WA_THROTTLE_MS * 4) recentWaByPhone.delete(k);
    }
  }
  return false;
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

export function notifyWhatsAppInboundPush(input: {
  tenantId: string;
  phone: string;
  contactName?: string;
  preview: string;
}) {
  if (shouldThrottleWhatsApp(input.tenantId, input.phone)) {
    return Promise.resolve({ sent: 0, skipped: true as const });
  }
  const name = (input.contactName || "").trim() || input.phone;
  const preview = input.preview.trim().slice(0, 120) || "Mensaje nuevo";
  return notifyPanelPush(input.tenantId, {
    kind: "whatsapp_inbound",
    title: `WhatsApp · ${name}`,
    body: preview,
    url: `/panel/inbox?q=${encodeURIComponent(input.phone)}`,
    tag: `wa-${input.phone}`,
  });
}

export function notifyNewOrderPush(input: {
  tenantId: string;
  orderNumber: string;
  customerName: string;
  totalLabel: string;
  orderId: string;
}) {
  return notifyPanelPush(input.tenantId, {
    kind: "order_new",
    title: `Nuevo pedido · #${input.orderNumber}`,
    body: `${input.customerName} · ${input.totalLabel}`,
    url: `/panel/pedidos?q=${encodeURIComponent(input.orderNumber)}`,
    tag: `order-${input.orderId}`,
  });
}

export function notifyOrderIncidenciaPush(input: {
  tenantId: string;
  orderNumber: string;
  customerName: string;
  orderId: string;
  excludeUserId?: string;
}) {
  return notifyPanelPush(
    input.tenantId,
    {
      kind: "order_incidencia",
      title: `Incidencia · #${input.orderNumber}`,
      body: input.customerName || "Pedido en incidencia",
      url: `/panel/pedidos?q=${encodeURIComponent(input.orderNumber)}`,
      tag: `incidencia-${input.orderId}`,
    },
    { excludeUserId: input.excludeUserId },
  );
}
