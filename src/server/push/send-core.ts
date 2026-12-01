import { takePublicAttempt } from "@/server/public-guard";
import type { PanelPushPayload } from "@/server/push/send-types";
import { deliverToTenant } from "@/server/push/send-core-deliver";

const WA_THROTTLE_MS = 45_000;

/** true = no enviar (ya hubo aviso reciente). Usa rate compartido 016 si está disponible. */
export async function shouldThrottleWhatsApp(tenantId: string, phone: string) {
  const allowed = await takePublicAttempt("panel-push-wa", `${tenantId}:${phone}`, {
    limit: 1,
    windowMs: WA_THROTTLE_MS,
  });
  return !allowed;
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
