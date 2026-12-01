import type { RoutedAgent } from "@/server/agent-central-types";

export function authorLine(name: string | null) {
  return `Guardó ${name?.trim() || "el panel"}.`;
}

export const AGENT_LABEL: Record<RoutedAgent, string> = {
  "AG-01": "Central",
  "AG-02": "Explorador",
  "AG-03": "Creador",
  "AG-04": "Analista",
  "AG-05": "Asesor",
  "AG-06": "Pedidos",
  "AG-07": "Clientes",
  "AG-11": "Bot WA",
};
