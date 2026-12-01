export const CHIP_RANK_FOLLOWUPS = [
  {
    id: "f1", phone: "3001234567", note: "Llamar mañana", stage: "espera", dueAt: "2026-12-01",
    priority: "normal", status: "open", createdAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "f2", phone: "573001234567", stage: "postventa", dueAt: "2026-11-01", priority: "high", status: "open",
    note: "Cliente molesto por demora del envío a Medellín y pide novedad urgente del pedido",
    createdAt: "2026-11-20T10:00:00.000Z",
  },
  {
    id: "f3", phone: "3019998877", note: "Otro", stage: "nuevo", dueAt: "2026-10-01",
    priority: "high", status: "open", createdAt: "2026-11-21T10:00:00.000Z",
  },
] as const;