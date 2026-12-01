import { order } from "@/lib/commerce-rules-fixtures";

export function buildCierreSpanOrders() {
  const pending = order({
    status: "pendiente_confirmacion",
    number: "P-2001",
    createdAt: "2026-11-18T15:00:00.000Z",
  });
  const moving = order({
    status: "en_preparacion",
    number: "P-2002",
    createdAt: "2026-11-20T15:00:00.000Z",
    providerRef: "DP-10",
  });
  const moved = order({
    status: "en_preparacion",
    number: "P-2002",
    createdAt: "2026-11-01T15:00:00.000Z",
    providerRef: "DP-10",
    history: [{ id: "evt-1", at: "2026-11-20T18:00:00.000Z", actorName: "Ana", summary: "Pasó el pedido a preparación." }],
  });
  const quiet = order({
    status: "confirmado",
    number: "P-1999",
    createdAt: "2026-11-01T15:00:00.000Z",
    history: [{ id: "evt-2", at: "2026-11-02T18:00:00.000Z", actorName: "Ana", summary: "Confirmó el pedido." }],
  });
  return { pending, moving, moved, quiet };
}
