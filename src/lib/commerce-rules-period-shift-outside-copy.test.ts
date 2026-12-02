import { describe, expect, it } from "vitest";
import { outsideCostCopyNote } from "@/lib/store-order";
import { OUTSIDE_COPY_ROWS, PREVIEW_GUIDE as previewGuide } from "@/lib/commerce-rules-period-shift-outside-cases";

describe("precio de la ficha", () => {
  it("outsideCostCopyNote", () => {
    const outsideCopy = outsideCostCopyNote(OUTSIDE_COPY_ROWS, previewGuide);
    for (const text of ["P-2100 y P-2101 guardan el costo en cifras distintas y pasarían a $50.000", "Sigue pendiente: no entra al margen ni a la utilidad.", "Está cancelado: no entra al margen ni a la utilidad.", "Siguen fuera: el margen estimado y la utilidad no se mueven."]) expect(outsideCopy).toContain(text);
    for (const text of ["P-2102", "P-2103", "3001234567"]) expect(outsideCopy).not.toContain(text);
    expect(outsideCostCopyNote([OUTSIDE_COPY_ROWS[2]], previewGuide)).toBe("");
  });
});
