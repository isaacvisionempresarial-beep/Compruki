import type { WhatsAppActionState } from "@/server/whatsapp-actions";

export { statusClass, statusLabel } from "@/components/panel/whatsapp-screen-shared-status";
export { area, btn, btnDark, card, ctrl, labelCap } from "@/components/panel/whatsapp-screen-shared-styles";

/** Avisos técnicos que no deben pintar la conexión como rota. */
export function isSoftWaWarning(text: string) {
  const t = text.toLowerCase();
  return (
    t.includes("suscripción waba") ||
    t.includes("subscribed_apps") ||
    t.includes("unsupported post request") ||
    t.includes("missing permissions")
  );
}

export const verifyInitial: WhatsAppActionState = {
  error: null,
  ok: null,
  connection: null,
  templates: [],
  recent: [],
};