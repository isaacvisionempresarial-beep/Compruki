import { describe, expect, it } from "vitest";
import {
  accountHoldNote,
  fichaDrift,
  fichaDriftNote
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("fichaDrift y accountHoldNote", () => {
    const stored = [{ number: "P-2040", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }];
    const fichaSame = fichaDrift(stored, { price: 80_000, cost: 40_000, shipping: 8_000, commissions: 2_000 });
    expect(fichaDriftNote(fichaSame, 80_000)).toBe("");
    const fichaPrice = fichaDrift(stored, { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 });
    expect(fichaPrice.priceNumbers).toEqual(["P-2040"]);
    expect(fichaDriftNote(fichaPrice, 90_000)).toContain("está en $90.000");
    expect(fichaDriftNote(fichaPrice, 90_000)).toContain("1 pedido guardó $80.000");
    expect(fichaDriftNote(fichaPrice, 90_000)).toContain("no reescribe el total");
    const fichaCost = fichaDrift(stored, { price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 });
    expect(fichaCost.priceNumbers).toEqual([]);
    expect(fichaCost.costNumbers).toEqual(["P-2040"]);
    const fichaCostNote = fichaDriftNote(fichaCost, 80_000);
    expect(fichaCostNote).toContain("el costo en $50.000");
    expect(fichaCostNote).toContain("Ese pedido guardó el costo en $40.000");
    expect(fichaCostNote).toContain("El total guardado no cambia.");
    expect(fichaCostNote).not.toContain("3001234567");
    const shipping = fichaDrift(stored, { price: 80_000, cost: 40_000, shipping: 9_000, commissions: 2_000 });
    expect(fichaDriftNote(shipping, 80_000)).toContain("el envío estimado en $9.000");
    expect(fichaDriftNote(shipping, 80_000)).toContain("el envío estimado en $8.000");
    const mixedCosts = fichaDrift(
      [...stored, { number: "P-2044", unitPrice: 80_000, unitCost: 30_000, unitShipping: 8_000, unitCommissions: 2_000 }],
      { price: 80_000, cost: 50_000, shipping: 8_000, commissions: 2_000 },
    );
    expect(fichaDriftNote(mixedCosts, 80_000)).toContain("el costo en cifras distintas");
    const pendingLine = [{ number: "P-2045", status: "pendiente_confirmacion" as const, unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }];
    const pendingDrift = fichaDrift(pendingLine, { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 });
    expect(pendingDrift.pendingNumbers).toEqual(["P-2045"]);
    expect(fichaDriftNote(pendingDrift, 90_000)).toContain("P-2045 sigue pendiente y no entra al margen ni a la utilidad.");
    expect(fichaDriftNote(pendingDrift, 90_000)).not.toContain("3001234567");
    expect(fichaDrift([{ number: "P-2046", status: "confirmado", unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 }], { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 }).pendingNumbers).toEqual([]);
    expect(accountHoldNote("confirmado")).toBe("");
    expect(accountHoldNote("entregado")).toBe("");
    const aside = { price: 90_000, cost: 40_000, shipping: 8_000, commissions: 2_000 };
    const money = { unitPrice: 80_000, unitCost: 40_000, unitShipping: 8_000, unitCommissions: 2_000 };
    expect(fichaDriftNote(fichaDrift([{ number: "P-2048", status: "cancelado", ...money }], aside), 90_000)).toContain("P-2048 está cancelado y no entra al margen ni a la utilidad.");
    expect(fichaDriftNote(fichaDrift([{ number: "P-2049", status: "incidencia", ...money }], aside), 90_000)).toContain("P-2049 está en incidencia y no suma como venta confirmada mientras dure.");
    expect(fichaDriftNote(fichaDrift([{ number: "P-2050", status: "devuelto", ...money }], aside), 90_000)).toContain("P-2050 está devuelto y el total guardado no entra a la utilidad.");
    expect(accountHoldNote("cancelado")).toContain("Está cancelado");
    expect(accountHoldNote("incidencia")).toContain("no suma como venta confirmada");
    expect(accountHoldNote("devuelto")).toContain("no entra a la utilidad");
  });
});
