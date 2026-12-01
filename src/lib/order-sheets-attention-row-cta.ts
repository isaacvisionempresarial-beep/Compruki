import type { AttentionOrder } from "@/lib/order-attention";
import { dropiHandoffText } from "@/lib/order-copy";
import { customerMessage } from "@/lib/order-customer";

export function appendAttentionRowCtaLines<T extends AttentionOrder>(
  lines: string[],
  row: { order: T; cta: string },
) {
  if (row.cta === "Marqué leído" && row.order.buyerNote?.trim()) {
    lines.push("Aviso del comprador:");
    lines.push(row.order.buyerNote.trim());
  }
  if (row.cta === "Marcar aviso") {
    lines.push("Mensaje para copiar. Copiarlo no lo envía:");
    lines.push(customerMessage(row.order));
  }
  if (row.cta === "Anotar número" || row.cta === "Anotar despacho") {
    lines.push("Texto para Dropi. Copiarlo no crea el pedido:");
    lines.push(dropiHandoffText(row.order));
  }
}
