import { describe, expect, it } from "vitest";
import { resultCloseSheets } from "@/lib/commerce-rules-result-close-cases";

describe("precio de la ficha", () => {
  it("cierre con drift de costo por producto", () => {
    const sheets = resultCloseSheets();
    for (const text of [
      "P-2034 guardó el costo en $40.000", "El margen y la utilidad siguen con lo guardado.",
      "Si copias en los que ya cuentan de este período, el margen estimado de P-2034 pasa de $30.000 a $20.000",
      "Esta vista no guarda el costo.",
    ]) expect(sheets.productCost).toContain(text);
    for (const text of ["Fuera de este período", "3001234567"]) expect(sheets.productCost).not.toContain(text);
  });
});
