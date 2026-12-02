import { describe, expect, it } from "vitest";
import { buildCostoHalfSheetCase } from "@/lib/commerce-rules-costo-half-sheet-fixtures";

describe("precio de la ficha", () => {
  it("resumen de copia completa y hojas sin datos del cliente", () => {
    const { savedFill, quietSheet, operatorSheet } = buildCostoHalfSheetCase();
    for (const text of ["Anotó el costo, el envío y las comisiones de la ficha.", "El pedido ya contaba", "El margen estimado no cerraba y queda en $20.000"]) expect(savedFill).toContain(text);
    expect(savedFill).not.toContain("reemplazó lo que ya no coincidía");
    for (const text of ["3001234567", "Calle 10"]) expect(quietSheet).not.toContain(text);
    for (const text of ["Siguiente paso: Ver pedido.", "Lo copia el propietario."]) expect(operatorSheet).toContain(text);
    expect(operatorSheet).not.toContain("Usar las cifras de hoy");
  });
});
