import { setVapidDetails } from "web-push";
import {
  pushVapidConfigured,
  pushVapidPrivateKey,
  pushVapidPublicKey,
  pushVapidSubject,
} from "@/server/push/env";
import { listTenantPushSubscriptions } from "@/server/push/subscriptions";
import type { PanelPushPayload } from "@/server/push/send-types";
import { deliverPushToSubscription } from "@/server/push/send-core-deliver-one";

function ensureVapid() {
  if (!pushVapidConfigured()) return false;
  setVapidDetails(pushVapidSubject(), pushVapidPublicKey(), pushVapidPrivateKey());
  return true;
}

export async function deliverToTenant(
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
      if (await deliverPushToSubscription(row, body, payload)) sent += 1;
    }),
  );

  return { sent, skipped: false as const };
}
