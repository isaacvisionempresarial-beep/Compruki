import { describe, expect, it } from "vitest";
import { fichaDriftCaseNotes } from "@/lib/commerce-rules-ficha-drift-cases";

describe("precio de la ficha", () => {
  it("fichaDrift y accountHoldNote", () => {
    const notes = fichaDriftCaseNotes();
    expect(notes.sameNote).toBe("");
    expect(notes.fichaPrice.priceNumbers).toEqual(["P-2040"]);
    for (const text of ["está en $90.000", "1 pedido guardó $80.000", "no reescribe el total"]) expect(notes.priceNote).toContain(text);
    expect(notes.fichaCost.priceNumbers).toEqual([]);
    expect(notes.fichaCost.costNumbers).toEqual(["P-2040"]);
    for (const text of ["el costo en $50.000", "Ese pedido guardó el costo en $40.000", "El total guardado no cambia."]) expect(notes.costNote).toContain(text);
    expect(notes.costNote).not.toContain("3001234567");
    expect(notes.shippingNote).toContain("el envío estimado en $9.000");
    expect(notes.shippingNote).toContain("el envío estimado en $8.000");
    expect(notes.mixedNote).toContain("el costo en cifras distintas");
  });
});
