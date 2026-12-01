import { describe, expect, it } from "vitest";
import { resultCloseSheets } from "@/lib/commerce-rules-result-close-cases";

describe("precio de la ficha", () => {
  it("cierre con drift de costo y precio por producto", () => {
    const sheets = resultCloseSheets();
    expect(sheets.mixedClose).toContain("el costo en cifras distintas");
    expect(sheets.mixedClose).toContain("El margen y la utilidad siguen con lo guardado.");
    expect(sheets.mixedClose).not.toContain("3001234567");
    expect(sheets.mixedClose).not.toContain("Calle 10");
    expect(sheets.productClose).toContain("Faja (SKU-1)");
    expect(sheets.productClose).toContain("va bajo ese producto");
    expect(sheets.productClose).toContain("P-2034 guardó $80.000");
    expect(sheets.productClose).toContain("siguen con el precio guardado");
    expect(sheets.productClose).not.toContain("3001234567");
    expect(sheets.productClose).not.toContain("Calle 10");
    expect(sheets.samePriceClose).not.toContain("va bajo ese producto");
    expect(sheets.productCost).toContain("P-2034 guardó el costo en $40.000");
    expect(sheets.productCost).toContain("El margen y la utilidad siguen con lo guardado.");
    expect(sheets.productCost).toContain("Si copias en los que ya cuentan de este período, el margen estimado de P-2034 pasa de $30.000 a $20.000");
    expect(sheets.productCost).toContain("Esta vista no guarda el costo.");
    expect(sheets.productCost).not.toContain("Fuera de este período");
    expect(sheets.productCost).not.toContain("3001234567");
    expect(sheets.outsideClose).toContain("Fuera de este período");
    expect(sheets.outsideClose).toContain("P-2082");
    expect(sheets.outsideClose).toContain("La ficha también copia esos pedidos");
    expect(sheets.outsideClose).toContain("P-2083 guarda el costo en $40.000 y pasaría a $50.000");
    expect(sheets.outsideClose).toContain("Sigue pendiente: no entra al margen ni a la utilidad.");
    expect(sheets.outsideClose).toContain("el margen estimado y la utilidad no se mueven");
    expect(sheets.outsideClose).not.toContain("3001234567");
    expect(sheets.outsideClose).toContain("Fuera de este período, el margen estimado pasa de $30.000 a $20.000");
    expect(sheets.outsideClose).toContain("La ficha también copia esos pedidos. Esta vista no guarda el costo.");
    expect(sheets.outsideClose).toContain("No suma pendientes, cancelados, en incidencia ni devueltos.");
    expect(sheets.outsideClose).not.toContain("3001234567");
    expect(sheets.outsideClose).not.toContain("Calle 10");
    expect(sheets.todoClose).not.toContain("fuera de este período");
  });
});
