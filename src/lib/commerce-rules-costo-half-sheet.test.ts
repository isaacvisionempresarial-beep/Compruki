import { describe, expect, it } from "vitest";
import { buildCostoHalfSheetCase } from "@/lib/commerce-rules-costo-half-sheet-fixtures";

describe("precio de la ficha", () => {
  it("hojas y resumen de copia parcial", () => {
    const { savedMix, savedOutside } = buildCostoHalfSheetCase();
    expect(savedMix).toContain("Anotó lo que faltaba y reemplazó lo que ya no coincidía");
    expect(savedMix).toContain("El pedido ya contaba");
    expect(savedMix).toContain("El margen estimado no cerraba y queda en $19.000");
    expect(savedMix).toContain("La utilidad realizada no cerraba y queda en $19.000");
    expect(savedMix).toContain("El total guardado no cambió");
    expect(savedMix).not.toContain("3001234567");
    expect(savedOutside).toContain("sigue fuera de la cuenta");
    expect(savedOutside).toContain("no se movieron");
    expect(savedOutside).not.toContain("ya contaba");
  });
});
