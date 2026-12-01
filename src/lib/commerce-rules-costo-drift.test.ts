import { describe, expect, it } from "vitest";
import { costoDriftCaseNotes } from "@/lib/commerce-rules-costo-drift-cases";

describe("precio de la ficha", () => {
  it("avisa si el costo de la ficha ya no es el guardado", () => {
    const notes = costoDriftCaseNotes();
    const has = (note: string, texts: string[]) => texts.forEach((text) => expect(note).toContain(text));
    const lacks = (note: string, texts: string[]) => texts.forEach((text) => expect(note).not.toContain(text));
    expect(notes.sameLen).toBe(0);
    has(notes.movedNote, ["hoy tiene el costo en $50.000", "guardó el costo en $40.000", "El total guardado no cambia"]);
    expect(notes.movedNote).not.toContain("envío estimado");
    has(notes.freightNote, ["el envío estimado en $9.000", "guardó el envío estimado en $8.000"]);
    expect(notes.bareLen).toBe(0);
    expect(notes.emptyLen).toBe(0);
    lacks(notes.sameSheet, ["hoy tiene el costo", "3001234567"]);
    has(notes.movedSheet, ["Sigue pendiente: no entra al margen ni a la utilidad.", "hoy tiene el costo en $50.000", "guardó el costo en $40.000", "Copiarlas no reescribe lo guardado"]);
    lacks(notes.movedSheet, ["3001234567", "Calle 10"]);
    has(notes.closeMoved, [
      "Sigue pendiente: no entra al margen ni a la utilidad.", "El cierre sigue con el costo guardado",
      "P-2033. La ficha de Faja hoy tiene el costo en $50.000", "guardó el costo en $40.000", "Registrados: $80.000",
    ]);
    lacks(notes.closeMoved, ["3001234567", "Calle 10"]);
    expect(notes.closeSame).not.toContain("hoy tiene el costo");
    expect(notes.closeEmpty).not.toContain("hoy tiene el costo");
  });
});
