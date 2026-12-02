import { describe, expect, it } from "vitest";
import { catalogDriftText, periodCostShiftNote } from "@/lib/store-order";
import { expectText } from "@/lib/commerce-rules-expect-text";
import { COSTED_ONLY, PENDING_ONLY, SHIFT_ORDERS, plannedOrders, plannedProducts, previewGuide } from "@/lib/commerce-rules-period-shift-fixtures";
describe("precio de la ficha", () => {
  it("periodCostShiftNote y catalogDriftText", () => {
    expectText(periodCostShiftNote(SHIFT_ORDERS, [previewGuide], "este período"), ["el margen estimado pasa de $60.000 a $40.000", "La utilidad realizada pasa de $27.000 a $17.000", "No suma pendientes, cancelados, en incidencia ni devueltos."], ["Fuera de este período", "3001234567", "Calle 10"]);
    expect([periodCostShiftNote(PENDING_ONLY, [previewGuide], "este período"), periodCostShiftNote(COSTED_ONLY, [previewGuide])]).toEqual(["", ""]);
    expectText(catalogDriftText(plannedProducts, plannedOrders), ["Si aparece un margen, es el que quedaría en los que ya cuentan"], ["3001234567"]);
  });
});
