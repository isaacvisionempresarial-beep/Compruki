import { accountHoldNote, fichaDrift, fichaDriftNote } from "@/lib/store-order";

const money = { unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 };
const guide = (patch: Partial<{ price: number; cost: number; shipping: number }> = {}) => ({ price: 80_000, cost: 40_000, shipping: 8_000, commissions: 2_000, ...patch });

export function fichaDriftCaseNotes() {
  const stored = [{ number: "P-2040", ...money }];
  const fichaPrice = fichaDrift(stored, guide({ price: 90_000 }));
  const fichaCost = fichaDrift(stored, guide({ cost: 50_000 }));
  const shipping = fichaDrift(stored, guide({ shipping: 9_000 }));
  const mixedCosts = fichaDrift([...stored, { number: "P-2044", ...money, unitCost: 30_000 }], guide({ cost: 50_000 }));
  const pendingDrift = fichaDrift([{ number: "P-2045", status: "pendiente_confirmacion" as const, ...money }], guide({ price: 90_000 }));
  const aside = guide({ price: 90_000 });
  return {
    sameNote: fichaDriftNote(fichaDrift(stored, guide()), 80_000),
    fichaPrice,
    priceNote: fichaDriftNote(fichaPrice, 90_000),
    fichaCost,
    costNote: fichaDriftNote(fichaCost, 80_000),
    shippingNote: fichaDriftNote(shipping, 80_000),
    mixedNote: fichaDriftNote(mixedCosts, 80_000),
    pendingDrift,
    pendingNote: fichaDriftNote(pendingDrift, 90_000),
    confirmedPending: fichaDrift([{ number: "P-2046", status: "confirmado", ...money }], aside).pendingNumbers,
    cancelNote: fichaDriftNote(fichaDrift([{ number: "P-2048", status: "cancelado", ...money }], aside), 90_000),
    incidenceNote: fichaDriftNote(fichaDrift([{ number: "P-2049", status: "incidencia", ...money }], aside), 90_000),
    returnedNote: fichaDriftNote(fichaDrift([{ number: "P-2050", status: "devuelto", ...money }], aside), 90_000),
    holdConfirmado: accountHoldNote("confirmado"), holdEntregado: accountHoldNote("entregado"), holdCancelado: accountHoldNote("cancelado"),
    holdIncidencia: accountHoldNote("incidencia"), holdDevuelto: accountHoldNote("devuelto"),
  };
}
