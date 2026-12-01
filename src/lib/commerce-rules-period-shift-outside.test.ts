import { describe, expect, it } from "vitest";
import { outsideCostCopyNote, periodCostShiftNote } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";
import { OUTSIDE_COPY_ROWS, PREVIEW_GUIDE as previewGuide, onlyAwayOrder, outsideRestOrders } from "@/lib/commerce-rules-period-shift-outside-cases";


describe("precio de la ficha", () => {
  it("periodCostShiftNote fuera del período y outsideCostCopyNote", () => {
    const outsideSum = periodCostShiftNote([order({ number: "P-2090", status: "confirmado" })], [previewGuide], "este período", outsideRestOrders());
    for (const text of ["Fuera de este período, el margen estimado pasa de $60.000 a $40.000", "Fuera de este período, la utilidad realizada pasa de $27.000 a $17.000", "La ficha también copia esos pedidos. Esta vista no guarda el costo."]) expect(outsideSum).toContain(text);
    for (const text of ["3001234567", "Calle 10"]) expect(outsideSum).not.toContain(text);
    const onlyAway = periodCostShiftNote([onlyAwayOrder()], [previewGuide], "este período", [order({ number: "P-2093", status: "confirmado" })]);
    expect(onlyAway).toContain("Fuera de este período, el margen estimado pasa de $30.000 a $20.000");
    for (const text of ["P-2096", "3001234567"]) expect(onlyAway).not.toContain(text);
    const outsideCopy = outsideCostCopyNote(OUTSIDE_COPY_ROWS, previewGuide);

    for (const text of ["P-2100 y P-2101 guardan el costo en cifras distintas y pasarían a $50.000", "Sigue pendiente: no entra al margen ni a la utilidad.", "Está cancelado: no entra al margen ni a la utilidad.", "Siguen fuera: el margen estimado y la utilidad no se mueven."]) expect(outsideCopy).toContain(text);
    for (const text of ["P-2102", "P-2103", "3001234567"]) expect(outsideCopy).not.toContain(text);
    expect(outsideCostCopyNote([OUTSIDE_COPY_ROWS[2]], previewGuide)).toBe("");
  });
});
