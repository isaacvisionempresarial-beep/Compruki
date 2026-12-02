import type { OrderStatus } from "@/lib/demo-data";
import { accountHoldNote, fichaDrift, fichaDriftNote } from "@/lib/store-order";

export const money = { unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 };
export const guide = (patch: Partial<{ price: number; cost: number; shipping: number }> = {}) => ({ price: 80_000, cost: 40_000, shipping: 8_000, commissions: 2_000, ...patch });

export function fichaAsideNotes() {
  const asideDrift = (number: string, status: OrderStatus) => fichaDrift([{ number, status, ...money }], guide({ price: 90_000 }));
  const asideNote = (number: string, status: OrderStatus) => fichaDriftNote(asideDrift(number, status), 90_000);
  return {
    pendingDrift: asideDrift("P-2045", "pendiente_confirmacion"), pendingNote: asideNote("P-2045", "pendiente_confirmacion"), confirmedPending: asideDrift("P-2046", "confirmado").pendingNumbers,
    cancelNote: asideNote("P-2048", "cancelado"), incidenceNote: asideNote("P-2049", "incidencia"), returnedNote: asideNote("P-2050", "devuelto"),
    holdConfirmado: accountHoldNote("confirmado"), holdEntregado: accountHoldNote("entregado"), holdCancelado: accountHoldNote("cancelado"), holdIncidencia: accountHoldNote("incidencia"), holdDevuelto: accountHoldNote("devuelto"),
  };
}
