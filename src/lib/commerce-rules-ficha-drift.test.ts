import { describe, expect, it } from "vitest";
import { fichaDriftCaseNotes } from "@/lib/commerce-rules-ficha-drift-cases";
import { expectText } from "@/lib/commerce-rules-expect-text";
describe("precio de la ficha", () => {
  it("fichaDrift y accountHoldNote", () => {
    const notes = fichaDriftCaseNotes();
    expect([notes.sameNote, notes.fichaPrice.priceNumbers, notes.fichaCost.priceNumbers, notes.fichaCost.costNumbers]).toEqual(["", ["P-2040"], [], ["P-2040"]]);
    expectText(notes.priceNote, ["está en $90.000", "1 pedido guardó $80.000", "no reescribe el total"]);
    expectText(notes.costNote, ["el costo en $50.000", "Ese pedido guardó el costo en $40.000", "El total guardado no cambia."], ["3001234567"]);
    expectText(notes.shippingNote, ["el envío estimado en $9.000", "el envío estimado en $8.000"]);
    expectText(notes.mixedNote, ["el costo en cifras distintas"]);
  });
});
