/** Textos copiables de Por atender. */
import {
  attentionCostAside,
  attentionQueues,
  type AttentionOrder,
} from "@/lib/order-attention";
import { accountHoldNote, type CostGuide } from "@/lib/order-costs";
import { dropiHandoffText } from "@/lib/order-copy";
import { customerMessage } from "@/lib/order-customer";
import {
  costDrift,
  costDriftNote,
  orderPriceStayNote,
  priceDrift,
  type PriceGuide,
} from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";

/** Texto de un solo pedido de la cola Por atender, para copiar a mano. */
export function attentionRowCopyText<T extends AttentionOrder>(
  queueTitle: string,
  row: { order: T; note: string; also: string[]; cta: string },
  canManageOrderMoney = true,
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
): string {
  const place = [row.order.city, row.order.department].filter(Boolean).join(" · ");
  const lines = [
    queueTitle,
    `${row.order.number} · ${row.order.customerName}${place ? ` · ${place}` : ""}`,
    row.note,
  ];
  if (row.also.length > 0) lines.push(`También: ${row.also.join(", ")}.`);
  const costAside = attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney);
  if (costAside) lines.push(costAside);
  lines.push(`Siguiente paso: ${row.cta}.`);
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
  const drift = orderPriceStayNote(row.order, priceGuides);
  if (drift) lines.push(drift);
  const costNote = costDriftNote(costDrift(row.order, costGuides));
  if (costNote) lines.push(costNote);
  if ((drift || costNote) && accountHoldNote(row.order.status)) lines.push(accountHoldNote(row.order.status));
  return lines.join("\n").trim();
}

export function attentionSheetText<T extends AttentionOrder>(
  orders: T[],
  guides: SizeGuide[] = [],
  canManageOrderMoney = true,
  priceGuides: PriceGuide[] = [],
  costGuides: CostGuide[] = [],
) {
  const queues = attentionQueues(orders, guides, canManageOrderMoney, costGuides);
  const lines = [
    "Por atender · un pedido, un siguiente paso",
    "Esta lista no se recorta por fecha. Copiarla no cobra, no envía el mensaje y no cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
  ];
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Marqué leído"))) {
    lines.push("Si el paso es leer el aviso del comprador, el texto va en ese pedido. Marcarlo no envía mensaje.");
  }
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Marcar aviso"))) {
    lines.push("Si el paso es avisar, el mensaje va en ese pedido. Copiarlo no lo envía.");
  }
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Anotar número" || row.cta === "Anotar despacho"))) {
    lines.push("Si el paso es anotar el número o el despacho, va el texto para Dropi, con celular y dirección. Copiarlo no crea el pedido.");
  }
  if (queues.some((queue) => queue.rows.some((row) => priceDrift(row.order, priceGuides).length > 0))) {
    lines.push("Si la ficha de hoy no es el precio guardado, van los dos montos en ese pedido. No hay botón para reescribir el precio. Copiarlos no reescribe el total.");
  }
  if (queues.some((queue) => queue.rows.some((row) => costDrift(row.order, costGuides).length > 0))) {
    lines.push("Si la ficha de hoy no es el costo guardado, van las dos cifras en ese pedido. Copiarlas no reescribe lo guardado ni el total.");
  }
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Usar las cifras de hoy"))) {
    lines.push("Si el paso es usar las cifras de hoy, esta lista no las guarda. El precio y el total guardado no cambian.");
  }
  if (queues.some((queue) => queue.rows.some((row) => row.cta === "Copiar costo y cifras"))) {
    lines.push("Si el paso es copiar costo y cifras, la misma copia anota lo que falta y reemplaza lo que ya no coincide. Esta lista no las guarda. El precio y el total guardado no cambian.");
  }
  if (queues.some((queue) => queue.rows.some((row) => attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney)))) {
    lines.push(
      canManageOrderMoney
        ? "Si el costo va en También, no es el siguiente paso. El botón del pedido lo copia. Esta lista no lo guarda. El precio y el total guardado no cambian."
        : "Si el costo va en También, no es el siguiente paso. Lo copia el propietario. Esta lista no lo guarda. El precio y el total guardado no cambian.",
    );
  }
  lines.push("");
  if (queues.length === 0) {
    lines.push("No hay pedidos esperando un dato o una herramienta.");
  } else {
    for (const queue of queues) {
      lines.push(`${queue.title} (${queue.rows.length})`);
      for (const row of queue.rows) {
        lines.push(attentionRowCopyText(queue.title, row, canManageOrderMoney, priceGuides, costGuides));
        lines.push("");
      }
    }
  }
  lines.push("Copiar no cobra. El total guardado no cambia. No envía el mensaje.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
