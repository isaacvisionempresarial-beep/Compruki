import type { PanelPushStatus } from "@/components/panel/panel-push-enable-state";

export function panelPushEnableLabel(status: PanelPushStatus, compact: boolean): string {
  if (status === "loading" || status === "busy") return "Avisos…";
  if (status === "on") return compact ? "Avisos on" : "Desactivar avisos push";
  return compact ? "Avisos" : "Activar avisos push";
}

export function panelPushEnableButtonClassName(compact: boolean, status: PanelPushStatus): string {
  if (compact) {
    return status === "on"
      ? "inline-flex h-9 items-center rounded-[10px] border border-accent bg-card px-2.5 text-sm font-semibold text-accent-strong hover:bg-subtle disabled:opacity-50"
      : "inline-flex h-9 items-center rounded-[10px] border border-line bg-card px-2.5 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-50";
  }
  return "inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-50";
}

export function panelPushEnableButtonTitle(status: PanelPushStatus): string {
  return status === "on"
    ? "Desactivar avisos push en este dispositivo"
    : "Recibir avisos aunque el panel esté cerrado (WhatsApp, pedidos, incidencias)";
}