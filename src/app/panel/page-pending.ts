import type { PendingApproval } from "@/server/agent-central-types";
export function buildPanelPendingSummary(pendingApprovals: PendingApproval[]) {
  const count = (kind: PendingApproval["kind"]) => pendingApprovals.filter((item) => item.kind === kind).length;
  return {
    total: pendingApprovals.length, pedidos: count("pedido"), borradores: count("borrador"), preguntas: count("pregunta"), seguimientos: count("seguimiento"),
    preview: pendingApprovals.slice(0, 4).map((item) => ({ id: item.id, kind: item.kind, label: item.label, detail: item.detail, href: item.href ?? "/panel/agentes#pendientes-humanos" })),
  };
}
