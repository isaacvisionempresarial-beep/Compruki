import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { getPilotTenantId } from "@/server/tenant";
import { createFollowup } from "@/server/followups-mutate";
import {
  advancePipelineOnOrderDelivered,
  advancePipelineOnOrderPlaced,
} from "@/server/followups-pipeline-advance";
import { hasOpenInboundFollowup } from "@/server/followups-pipeline-lead-store";

async function ensureOrderFollowup(input: {
  phone: string;
  customerName: string;
  orderNumber: string;
  stage: "pedido" | "postventa";
  note: string;
}) {
  const phone = normalizeCrmPhone(input.phone);
  if (phone.length < 7) return;
  const tenantId = await getPilotTenantId();
  const existing = await hasOpenInboundFollowup(tenantId, phone, phone);
  if (!existing) {
    await createFollowup({
      phone,
      customerName: input.customerName.trim().slice(0, 120),
      orderNumber: input.orderNumber,
      note: input.note,
      stage: input.stage,
      priority: "normal",
      createdBy: "pipeline-auto",
    });
  }
  if (input.stage === "pedido") await advancePipelineOnOrderPlaced({ tenantId, phone });
  else await advancePipelineOnOrderDelivered({ tenantId, phone });
}

/** Al crear pedido: Lead/CRM → etapa Pedido (crea seguimiento si no había). */
export function schedulePipelineOnOrderPlaced(order: { phone: string; customerName: string; number: string }) {
  void ensureOrderFollowup({
    phone: order.phone,
    customerName: order.customerName,
    orderNumber: order.number,
    stage: "pedido",
    note: `Pedido ${order.number} creado. Movido a Pedido en el pipeline.`,
  }).catch(() => undefined);
}

/** Al marcar entregado: CRM → Postventa. */
export function schedulePipelineOnOrderDelivered(order: { phone: string; customerName: string; number: string }) {
  void ensureOrderFollowup({
    phone: order.phone,
    customerName: order.customerName,
    orderNumber: order.number,
    stage: "postventa",
    note: `Pedido ${order.number} entregado. Movido a Postventa.`,
  }).catch(() => undefined);
}
