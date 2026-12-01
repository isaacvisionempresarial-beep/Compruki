import type { OrderStatus } from "@/lib/demo-data";
import { accountHoldNote, fichaDrift, fichaDriftNote } from "@/lib/store-order";

const money = { unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 };
const guide = (patch: Partial<{ price: number; cost: number; shipping: number }> = {}) => ({ price: 80_000, cost: 40_000, shipping: 8_000, commissions: 2_000, ...patch });

export function fichaDriftCaseNotes() {
  const stored = [{ number: "P-2040", ...money }];
  const [fichaPrice, fichaCost] = [guide({ price: 90_000 }), guide({ cost: 50_000 })].map((patched) => fichaDrift(stored, patched));
  const asideDrift = (number: string, status: OrderStatus) => fichaDrift([{ number, status, ...money }], guide({ price: 90_000 }));
  const asideNote = (number: string, status: OrderStatus) => fichaDriftNote(asideDrift(number, status), 90_000);
  return {
    fichaPrice, fichaCost, pendingDrift: asideDrift("P-2045", "pendiente_confirmacion"),
    sameNote: fichaDriftNote(fichaDrift(stored, guide()), 80_000), priceNote: fichaDriftNote(fichaPrice, 90_000), costNote: fichaDriftNote(fichaCost, 80_000),
    shippingNote: fichaDriftNote(fichaDrift(stored, guide({ shipping: 9_000 })), 80_000),
    mixedNote: fichaDriftNote(fichaDrift([...stored, { number: "P-2044", ...money, unitCost: 30_000 }], guide({ cost: 50_000 })), 80_000),
    pendingNote: asideNote("P-2045", "pendiente_confirmacion"), confirmedPending: asideDrift("P-2046", "confirmado").pendingNumbers,
    cancelNote: asideNote("P-2048", "cancelado"), incidenceNote: asideNote("P-2049", "incidencia"), returnedNote: asideNote("P-2050", "devuelto"),
    holdConfirmado: accountHoldNote("confirmado"), holdEntregado: accountHoldNote("entregado"), holdCancelado: accountHoldNote("cancelado"), holdIncidencia: accountHoldNote("incidencia"), holdDevuelto: accountHoldNote("devuelto"),
  };
}
