"use server";

import type { DropiQueuedJob } from "@/lib/dropi-provider";

export const QUEUE_NOTE =
  "Quedó en la cola para Dropi. Sigue bloqueada: esta aplicación no tiene autorización. No se creó una orden allá. El total guardado no cambió. Nadie cobra en el sitio.";

export type LinkRow = {
  id: string;
  order_id: string;
  order_number: string;
  sync_status: string;
  external_order_id: string | null;
  idempotency_key: string;
};

export function missingTable(message: string) {
  return message.includes("schema cache") || message.includes("does not exist") || message.includes("Could not find");
}

export const RECONCILED_DETAIL = "Anotado a mano. Esta aplicación no lo envió y no lo reintentará.";
export const NOTICE_DETAIL =
  "Aviso operativo: no hay autorización para enviar. No se reintenta. La recuperación es anotar el número a mano. El cliente no recibe este aviso.";

export function presentJob(row: LinkRow): DropiQueuedJob {
  const noted = row.external_order_id?.trim();
  if (noted) {
    return {
      orderId: row.order_id,
      orderNumber: row.order_number,
      status: "conciliado",
      detail: `${RECONCILED_DETAIL} Número ${noted}. El total guardado no cambió.`,
    };
  }
  if (row.sync_status === "incidencia") {
    return {
      orderId: row.order_id,
      orderNumber: row.order_number,
      status: "aviso",
      detail: `${NOTICE_DETAIL} El total guardado no cambió.`,
    };
  }
  return {
    orderId: row.order_id,
    orderNumber: row.order_number,
    status: "bloqueado",
    detail:
      row.sync_status === "bloqueado"
        ? "Bloqueado: no hay autorización. No se creó una orden en Dropi."
        : "La fila no puede darse por enviada: no hay autorización. No se creó una orden en Dropi.",
  };
}
