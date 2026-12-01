import { describe, expect, it } from "vitest";
import { resultCloseSheets } from "@/lib/commerce-rules-result-close-cases";

describe("precio de la ficha", () => {
  it("cierre con drift de costo y precio por producto", () => {
    const sheets = resultCloseSheets();
    expect(sheets.mixedClose).toContain("el costo en cifras distintas");
    expect(sheets.mixedClose).toContain("El margen y la utilidad siguen con lo guardado.");
    for (const text of ["3001234567", "Calle 10"]) expect(sheets.mixedClose).not.toContain(text);
    for (const text of ["Faja (SKU-1)", "va bajo ese producto", "P-2034 guardó $80.000", "siguen con el precio guardado"]) expect(sheets.productClose).toContain(text);
    for (const text of ["3001234567", "Calle 10"]) expect(sheets.productClose).not.toContain(text);
    expect(sheets.samePriceClose).not.toContain("va bajo ese producto");
    for (const text of [
      "P-2034 guardó el costo en $40.000", "El margen y la utilidad siguen con lo guardado.",
      "Si copias en los que ya cuentan de este período, el margen estimado de P-2034 pasa de $30.000 a $20.000",
      "Esta vista no guarda el costo.",
    ]) expect(sheets.productCost).toContain(text);
    for (const text of ["Fuera de este período", "3001234567"]) expect(sheets.productCost).not.toContain(text);
    for (const text of [
      "Fuera de este período", "P-2082", "La ficha también copia esos pedidos",
      "P-2083 guarda el costo en $40.000 y pasaría a $50.000", "Sigue pendiente: no entra al margen ni a la utilidad.",
      "el margen estimado y la utilidad no se mueven", "Fuera de este período, el margen estimado pasa de $30.000 a $20.000",
      "La ficha también copia esos pedidos. Esta vista no guarda el costo.",
      "No suma pendientes, cancelados, en incidencia ni devueltos.",
    ]) expect(sheets.outsideClose).toContain(text);
    for (const text of ["3001234567", "Calle 10"]) expect(sheets.outsideClose).not.toContain(text);
    expect(sheets.todoClose).not.toContain("fuera de este período");
  });
});
