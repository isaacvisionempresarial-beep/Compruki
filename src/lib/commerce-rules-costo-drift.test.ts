import { describe, expect, it } from "vitest";
import {
  attentionSheetText,
  closeSheetText,
  costDrift,
  costDriftNote
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("avisa si el costo de la ficha ya no es el guardado", () => {
    const current = order({ status: "confirmado", number: "P-2032" });
    const sameGuide = [{ sku: "SKU-1", cost: 40_000, shipping: 8_000, commissions: 2_000 }];
    expect(costDrift(current, sameGuide)).toHaveLength(0);
    const moved = costDrift(current, [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }]);
    expect(costDriftNote(moved)).toContain("hoy tiene el costo en $50.000");
    expect(costDriftNote(moved)).toContain("guardó el costo en $40.000");
    expect(costDriftNote(moved)).toContain("El total guardado no cambia");
    expect(costDriftNote(moved)).not.toContain("envío estimado");
    const freight = costDrift(current, [{ sku: "SKU-1", cost: 40_000, shipping: 9_000, commissions: 2_000 }]);
    expect(costDriftNote(freight)).toContain("el envío estimado en $9.000");
    expect(costDriftNote(freight)).toContain("guardó el envío estimado en $8.000");
    const bare = order({
      status: "confirmado",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
    });
    expect(costDrift(bare, [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }])).toHaveLength(0);
    expect(costDrift(current, [])).toHaveLength(0);
    const pending = order({ status: "pendiente_confirmacion", number: "P-2033" });
    const sameSheet = attentionSheetText([pending], [], true, [], sameGuide);
    expect(sameSheet).not.toContain("hoy tiene el costo");
    expect(sameSheet).not.toContain("3001234567");
    const movedSheet = attentionSheetText([pending], [], true, [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }]);
    expect(movedSheet).toContain("Sigue pendiente: no entra al margen ni a la utilidad.");
    expect(movedSheet).toContain("hoy tiene el costo en $50.000");
    expect(movedSheet).toContain("guardó el costo en $40.000");
    expect(movedSheet).toContain("Copiarlas no reescribe lo guardado");
    expect(movedSheet).not.toContain("3001234567");
    expect(movedSheet).not.toContain("Calle 10");
    const closeMoved = closeSheetText([pending], "hoy", "creados", [], [], [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }]);
    expect(closeMoved).toContain("Sigue pendiente: no entra al margen ni a la utilidad.");
    expect(closeMoved).toContain("El cierre sigue con el costo guardado");
    expect(closeMoved).toContain("P-2033. La ficha de Faja hoy tiene el costo en $50.000");
    expect(closeMoved).toContain("guardó el costo en $40.000");
    expect(closeMoved).toContain("Registrados: $80.000");
    expect(closeMoved).not.toContain("3001234567");
    expect(closeMoved).not.toContain("Calle 10");
    expect(closeSheetText([pending], "hoy", "creados", [], [], sameGuide)).not.toContain("hoy tiene el costo");
    expect(closeSheetText([pending], "hoy", "creados")).not.toContain("hoy tiene el costo");
  });
});
