import {
  attentionCostAside,
  attentionQueues,
  type AttentionOrder,
} from "@/lib/order-attention";
import type { CostGuide } from "@/lib/order-costs";
import { costDrift, priceDrift, type PriceGuide } from "@/lib/order-drift";
import type { SizeGuide } from "@/lib/order-size";

type AttentionQueueRow = ReturnType<typeof attentionQueues>[number]["rows"][number];

export function attentionSheetPreambleLines<T extends AttentionOrder>(
  queues: ReturnType<typeof attentionQueues<T>>,
  canManageOrderMoney: boolean,
  priceGuides: PriceGuide[],
  costGuides: CostGuide[],
) {
  const rows = (predicate: (row: AttentionQueueRow) => boolean) =>
    queues.some((queue) => queue.rows.some(predicate));

  const lines = [
    "Por atender · un pedido, un siguiente paso",
    "Esta lista no se recorta por fecha. Copiarla no cobra, no envía el mensaje y no cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
  ];
  if (rows((row) => row.cta === "Marqué leído")) {
    lines.push("Si el paso es leer el aviso del comprador, el texto va en ese pedido. Marcarlo no envía mensaje.");
  }
  if (rows((row) => row.cta === "Marcar aviso")) {
    lines.push("Si el paso es avisar, el mensaje va en ese pedido. Copiarlo no lo envía.");
  }
  if (rows((row) => row.cta === "Anotar número" || row.cta === "Anotar despacho")) {
    lines.push("Si el paso es anotar el número o el despacho, va el texto para Dropi, con celular y dirección. Copiarlo no crea el pedido.");
  }
  if (rows((row) => priceDrift(row.order, priceGuides).length > 0)) {
    lines.push("Si la ficha de hoy no es el precio guardado, van los dos montos en ese pedido. No hay botón para reescribir el precio. Copiarlos no reescribe el total.");
  }
  if (rows((row) => costDrift(row.order, costGuides).length > 0)) {
    lines.push("Si la ficha de hoy no es el costo guardado, van las dos cifras en ese pedido. Copiarlas no reescribe lo guardado ni el total.");
  }
  if (rows((row) => row.cta === "Usar las cifras de hoy")) {
    lines.push("Si el paso es usar las cifras de hoy, esta lista no las guarda. El precio y el total guardado no cambian.");
  }
  if (rows((row) => row.cta === "Copiar costo y cifras")) {
    lines.push("Si el paso es copiar costo y cifras, la misma copia anota lo que falta y reemplaza lo que ya no coincide. Esta lista no las guarda. El precio y el total guardado no cambian.");
  }
  if (rows((row) => Boolean(attentionCostAside(row.note, row.order, costGuides, canManageOrderMoney)))) {
    lines.push(
      canManageOrderMoney
        ? "Si el costo va en También, no es el siguiente paso. El botón del pedido lo copia. Esta lista no lo guarda. El precio y el total guardado no cambian."
        : "Si el costo va en También, no es el siguiente paso. Lo copia el propietario. Esta lista no lo guarda. El precio y el total guardado no cambian.",
    );
  }
  return lines;
}