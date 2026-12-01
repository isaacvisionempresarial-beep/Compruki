import type { BoardFilter } from "@/components/panel/customers-screen-shared";

export type ClientesSearchParams = {
  creado?: string;
  cerrado?: string;
  movido?: string;
  prioridad?: string;
  error?: string;
  agente?: string;
  agenteError?: string;
  f?: string;
  aviso?: string;
};

export function clientesBoardFilter(raw: string | undefined): BoardFilter {
  const filterRaw = (raw ?? "").trim().toLowerCase();
  return filterRaw === "mine" ||
    filterRaw === "overdue" ||
    filterRaw === "today" ||
    filterRaw === "high" ||
    filterRaw === "all"
    ? filterRaw
    : "all";
}

export function clientesFlash(params: ClientesSearchParams): string | null {
  if (params.aviso === "sync") return "Guardado en CRM; no se pudo espejar al Inbox WhatsApp.";
  if (params.creado === "1") return "Seguimiento guardado. No se envió mensaje.";
  if (params.cerrado === "1") return "Seguimiento cerrado.";
  if (params.movido === "1") return "Pipeline actualizado.";
  return null;
}

export function clientesBoardBadges(
  boardBadges: { open: number; mine: number; overdue: number; today: number; high: number } | null,
) {
  if (!boardBadges) return null;
  return {
    all: boardBadges.open,
    mine: boardBadges.mine,
    overdue: boardBadges.overdue,
    today: boardBadges.today,
    high: boardBadges.high,
  };
}
