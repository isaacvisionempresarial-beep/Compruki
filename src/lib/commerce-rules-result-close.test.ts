import { describe, expect, it } from "vitest";
import {
  closeSheetText
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("cierre con drift de costo y precio por producto", () => {
    const confirmed = order({ status: "confirmado", number: "P-2034" });
    const otherCost = order({
      status: "confirmado",
      number: "P-2038",
      id: "77777777-7777-4777-8777-777777777777",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitCost: 30_000, unitShipping: 8_000, unitCommissions: 2_000 }],
    });
    const mixedClose = closeSheetText([confirmed, otherCost], "hoy", "creados", [], [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }]);
    expect(mixedClose).toContain("el costo en cifras distintas");
    expect(mixedClose).toContain("El margen y la utilidad siguen con lo guardado.");
    expect(mixedClose).not.toContain("3001234567");
    expect(mixedClose).not.toContain("Calle 10");
    const productClose = closeSheetText([confirmed], "hoy", "creados", [], [{ sku: "SKU-1", price: 90_000 }]);
    expect(productClose).toContain("Faja (SKU-1)");
    expect(productClose).toContain("va bajo ese producto");
    expect(productClose).toContain("P-2034 guardó $80.000");
    expect(productClose).toContain("siguen con el precio guardado");
    expect(productClose).not.toContain("3001234567");
    expect(productClose).not.toContain("Calle 10");
    expect(closeSheetText([confirmed], "hoy", "creados", [], [{ sku: "SKU-1", price: 80_000 }])).not.toContain("va bajo ese producto");
    const productCost = closeSheetText([confirmed], "hoy", "creados", [], [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }]);
    expect(productCost).toContain("P-2034 guardó el costo en $40.000");
    expect(productCost).toContain("El margen y la utilidad siguen con lo guardado.");
    expect(productCost).toContain("Si copias en los que ya cuentan de este período, el margen estimado de P-2034 pasa de $30.000 a $20.000");
    expect(productCost).toContain("Esta vista no guarda el costo.");
    expect(productCost).not.toContain("Fuera de este período");
    expect(productCost).not.toContain("3001234567");
    const outsideClose = closeSheetText([confirmed], "hoy", "creados", [], [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }], [order({ number: "P-2082", status: "confirmado" }), order({ number: "P-2083", status: "pendiente_confirmacion" })]);
    expect(outsideClose).toContain("Fuera de este período");
    expect(outsideClose).toContain("P-2082");
    expect(outsideClose).toContain("La ficha también copia esos pedidos");
    expect(outsideClose).toContain("P-2083 guarda el costo en $40.000 y pasaría a $50.000");
    expect(outsideClose).toContain("Sigue pendiente: no entra al margen ni a la utilidad.");
    expect(outsideClose).toContain("el margen estimado y la utilidad no se mueven");
    expect(outsideClose).not.toContain("3001234567");
    expect(outsideClose).toContain("Fuera de este período, el margen estimado pasa de $30.000 a $20.000");
    expect(outsideClose).toContain("La ficha también copia esos pedidos. Esta vista no guarda el costo.");
    expect(outsideClose).toContain("No suma pendientes, cancelados, en incidencia ni devueltos.");
    expect(outsideClose).not.toContain("3001234567");
    expect(outsideClose).not.toContain("Calle 10");
    expect(closeSheetText([confirmed], "todo", "creados", [], [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }])).not.toContain("fuera de este período");
  });
});
