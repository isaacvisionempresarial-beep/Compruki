import { describe, expect, it } from "vitest";
import { costoDriftCaseNotes } from "@/lib/commerce-rules-costo-drift-cases";

describe("precio de la ficha", () => {
  it("avisa si el costo de la ficha ya no es el guardado", () => {
    const notes = costoDriftCaseNotes();
    expect(notes.sameLen).toBe(0);
    expect(notes.movedNote).toContain("hoy tiene el costo en $50.000");
    expect(notes.movedNote).toContain("guardó el costo en $40.000");
    expect(notes.movedNote).toContain("El total guardado no cambia");
    expect(notes.movedNote).not.toContain("envío estimado");
    expect(notes.freightNote).toContain("el envío estimado en $9.000");
    expect(notes.freightNote).toContain("guardó el envío estimado en $8.000");
    expect(notes.bareLen).toBe(0);
    expect(notes.emptyLen).toBe(0);
    expect(notes.sameSheet).not.toContain("hoy tiene el costo");
    expect(notes.sameSheet).not.toContain("3001234567");
    expect(notes.movedSheet).toContain("Sigue pendiente: no entra al margen ni a la utilidad.");
    expect(notes.movedSheet).toContain("hoy tiene el costo en $50.000");
    expect(notes.movedSheet).toContain("guardó el costo en $40.000");
    expect(notes.movedSheet).toContain("Copiarlas no reescribe lo guardado");
    expect(notes.movedSheet).not.toContain("3001234567");
    expect(notes.movedSheet).not.toContain("Calle 10");
    expect(notes.closeMoved).toContain("Sigue pendiente: no entra al margen ni a la utilidad.");
    expect(notes.closeMoved).toContain("El cierre sigue con el costo guardado");
    expect(notes.closeMoved).toContain("P-2033. La ficha de Faja hoy tiene el costo en $50.000");
    expect(notes.closeMoved).toContain("guardó el costo en $40.000");
    expect(notes.closeMoved).toContain("Registrados: $80.000");
    expect(notes.closeMoved).not.toContain("3001234567");
    expect(notes.closeMoved).not.toContain("Calle 10");
    expect(notes.closeSame).not.toContain("hoy tiene el costo");
    expect(notes.closeEmpty).not.toContain("hoy tiene el costo");
  });
});
