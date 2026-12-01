import { listPendingApprovals } from "@/server/agent-central-pending";
import { piece } from "@/server/agent-central-route-task-piece";

export async function appendPendingHumansSummary(summary: string[]): Promise<void> {
  const pending = await listPendingApprovals();
  if (pending.length > 0) {
    const pedidos = pending.filter((item) => item.kind === "pedido").length;
    const borradores = pending.filter((item) => item.kind === "borrador").length;
    const preguntas = pending.filter((item) => item.kind === "pregunta").length;
    const seguimientos = pending.filter((item) => item.kind === "seguimiento").length;
    const parts = [
      piece(pedidos, "pedido", "pedidos"),
      piece(borradores, "borrador", "borradores"),
      piece(preguntas, "pregunta", "preguntas"),
      piece(seguimientos, "seguimiento", "seguimientos"),
    ].filter(Boolean);
    summary.push(`Pendientes humanos: ${parts.join(", ")}.`);
  } else {
    summary.push("Pendientes humanos: no hay pedidos, borradores, preguntas ni seguimientos en espera.");
  }
}
