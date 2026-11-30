import type { WhatsAppActionState } from "@/server/whatsapp-actions";
import type { WhatsAppConnectionState } from "@/server/whatsapp/connection";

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

export function statusLabel(status: WhatsAppConnectionState["status"]) {
  switch (status) {
    case "verificada":
      return "Verificada";
    case "configurada":
      return "Credenciales listas";
    case "error":
      return "Error";
    default:
      return "Sin configurar";
  }
}

export function statusClass(status: WhatsAppConnectionState["status"]) {
  switch (status) {
    case "verificada":
      return "text-success";
    case "configurada":
      return "text-warning";
    case "error":
      return "text-danger";
    default:
      return "text-muted";
  }
}

export const card = "elevate-1 mt-2 rounded-[12px] border border-line bg-card px-2.5 py-2";
export const ctrl =
  "h-7 w-full rounded-[6px] border border-line bg-canvas px-2 text-[11px] text-ink outline-none focus:border-ink";
export const area =
  "w-full rounded-[6px] border border-line bg-canvas px-2 py-1.5 text-[11px] text-ink outline-none focus:border-ink";
export const btn =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] border border-line bg-card px-2 text-[11px] font-semibold text-ink hover:bg-subtle disabled:opacity-50";
export const btnDark =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] bg-ink px-2.5 text-[11px] font-semibold text-canvas disabled:opacity-50";
export const labelCap = "text-[10px] font-bold tracking-[0.08em] text-muted uppercase";