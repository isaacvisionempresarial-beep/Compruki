import {
  accountHoldNote,
  fichaDrift,
  fichaDriftNote,
} from "@/lib/store-order";

export function fichaDriftCaseNotes() {
  const stored = [{ number: "P-2040", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }];
  const fichaSame = fichaDrift(stored, { price: 80_000, cost: 40_000, shipping: 8_000, commissions: 2_000 });
  const fichaPrice = fichaDrift(stored, { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 });
  const fichaCost = fichaDrift(stored, { price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 });
  const shipping = fichaDrift(stored, { price: 80_000, cost: 40_000, shipping: 9_000, commissions: 2_000 });
  const mixedCosts = fichaDrift(
    [...stored, { number: "P-2044", unitPrice: 80_000, unitCost: 30_000, unitShipping: 8_000, unitCommissions: 2_000 }],
    { price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 },
  );
  const pendingLine = [{ number: "P-2045", status: "pendiente_confirmacion" as const, unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }];
  const pendingDrift = fichaDrift(pendingLine, { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 });
  const aside = { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 };
  const money = { unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 };
  return {
    sameNote: fichaDriftNote(fichaSame, 80_000),
    fichaPrice,
    priceNote: fichaDriftNote(fichaPrice, 90_000),
    fichaCost,
    costNote: fichaDriftNote(fichaCost, 80_000),
    shippingNote: fichaDriftNote(shipping, 80_000),
    mixedNote: fichaDriftNote(mixedCosts, 80_000),
    pendingDrift,
    pendingNote: fichaDriftNote(pendingDrift, 90_000),
    confirmedPending: fichaDrift([{ number: "P-2046", status: "confirmado", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }], { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 }).pendingNumbers,
    cancelNote: fichaDriftNote(fichaDrift([{ number: "P-2048", status: "cancelado", ...money }], aside), 90_000),
    incidenceNote: fichaDriftNote(fichaDrift([{ number: "P-2049", status: "incidencia", ...money }], aside), 90_000),
    returnedNote: fichaDriftNote(fichaDrift([{ number: "P-2050", status: "devuelto", ...money }], aside), 90_000),
    holdConfirmado: accountHoldNote("confirmado"),
    holdEntregado: accountHoldNote("entregado"),
    holdCancelado: accountHoldNote("cancelado"),
    holdIncidencia: accountHoldNote("incidencia"),
    holdDevuelto: accountHoldNote("devuelto"),
  };
}
