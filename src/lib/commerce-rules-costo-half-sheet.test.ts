import { describe, it } from "vitest";
import { buildCostoHalfSheetCase } from "@/lib/commerce-rules-costo-half-sheet-fixtures";
import { expectText } from "@/lib/commerce-rules-expect-text";
describe("precio de la ficha", () => {
  it("hojas y resumen de copia parcial", () => {
    const { savedMix, savedOutside } = buildCostoHalfSheetCase();
    expectText(savedMix, ["Anotó lo que faltaba y reemplazó lo que ya no coincidía", "El pedido ya contaba", "El margen estimado no cerraba y queda en $19.000", "La utilidad realizada no cerraba y queda en $19.000", "El total guardado no cambió"], ["3001234567"]);
    expectText(savedOutside, ["sigue fuera de la cuenta", "no se movieron"], ["ya contaba"]);
  }); });
