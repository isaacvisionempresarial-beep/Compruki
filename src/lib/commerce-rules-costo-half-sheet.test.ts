import { describe, expect, it } from "vitest";
import { buildCostoHalfSheetCase } from "@/lib/commerce-rules-costo-half-sheet-fixtures";

describe("precio de la ficha", () => {
  it("hojas y resumen de copia parcial", () => {
    const { savedMix, savedOutside, savedFill, quietSheet, operatorSheet } = buildCostoHalfSheetCase();
    expect(savedMix).toContain("Anotó lo que faltaba y reemplazó lo que ya no coincidía");
    expect(savedMix).toContain("El pedido ya contaba");
    expect(savedMix).toContain("El margen estimado no cerraba y queda en $19.000");
    expect(savedMix).toContain("La utilidad realizada no cerraba y queda en $19.000");
    expect(savedMix).toContain("El total guardado no cambió");
    expect(savedMix).not.toContain("3001234567");
    expect(savedOutside).toContain("sigue fuera de la cuenta");
    expect(savedOutside).toContain("no se movieron");
    expect(savedOutside).not.toContain("ya contaba");
    expect(savedFill).toContain("Anotó el costo, el envío y las comisiones de la ficha.");
    expect(savedFill).toContain("El pedido ya contaba");
    expect(savedFill).toContain("El margen estimado no cerraba y queda en $20.000");
    expect(savedFill).not.toContain("reemplazó lo que ya no coincidía");
    expect(quietSheet).not.toContain("3001234567");
    expect(quietSheet).not.toContain("Calle 10");
    expect(operatorSheet).toContain("Siguiente paso: Ver pedido.");
    expect(operatorSheet).toContain("Lo copia el propietario.");
    expect(operatorSheet).not.toContain("Usar las cifras de hoy");
  });
});
