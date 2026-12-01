import type { PendingApproval } from "@/server/agent-central-types";

export function buildPanelPendingSummary(pendingApprovals: PendingApproval[]) {
  return {
    total: pendingApprovals.length,
    pedidos: pendingApprovals.filter((item) => item.kind === "pedido").length,
    borradores: pendingApprovals.filter((item) => item.kind === "borrador").length,
    preguntas: pendingApprovals.filter((item) => item.kind === "pregunta").length,
    seguimientos: pendingApprovals.filter((item) => item.kind === "seguimiento").length,
    preview: pendingApprovals.slice(0, 4).map((item) => ({
      id: item.id,
      kind: item.kind,
      label: item.label,
      detail: item.detail,
      href: item.href ?? "/panel/agentes#pendientes-humanos",
    })),
  };
}
