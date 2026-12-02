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
  });
});
