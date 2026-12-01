import { listPendingApprovals } from "@/server/agent-central-pending";
import { piece } from "@/server/agent-central-route-task-piece";
export async function appendPendingHumansSummary(summary: string[]): Promise<void> {
  const pending = await listPendingApprovals();
  if (pending.length > 0) {
    const count = (kind: string) => pending.filter((item) => item.kind === kind).length;
    const parts = [
      piece(count("pedido"), "pedido", "pedidos"), piece(count("borrador"), "borrador", "borradores"),
      piece(count("pregunta"), "pregunta", "preguntas"), piece(count("seguimiento"), "seguimiento", "seguimientos"),
    ].filter(Boolean);
    summary.push(`Pendientes humanos: ${parts.join(", ")}.`);
  } else {
    summary.push("Pendientes humanos: no hay pedidos, borradores, preguntas ni seguimientos en espera.");
  }
}
