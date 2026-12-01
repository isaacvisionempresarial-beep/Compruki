import { describe, expect, it } from "vitest";
import { fichaDriftCaseNotes } from "@/lib/commerce-rules-ficha-drift-cases";

describe("precio de la ficha: pedidos fuera de la cuenta", () => {
  it("fichaDrift y accountHoldNote", () => {
    const notes = fichaDriftCaseNotes();
    expect(notes.pendingDrift.pendingNumbers).toEqual(["P-2045"]);
    expect(notes.pendingNote).toContain("P-2045 sigue pendiente y no entra al margen ni a la utilidad.");
    expect(notes.pendingNote).not.toContain("3001234567");
    expect(notes.confirmedPending).toEqual([]);
    expect(notes.holdConfirmado).toBe("");
    expect(notes.holdEntregado).toBe("");
    expect(notes.cancelNote).toContain("P-2048 está cancelado y no entra al margen ni a la utilidad.");
    expect(notes.incidenceNote).toContain("P-2049 está en incidencia y no suma como venta confirmada mientras dure.");
    expect(notes.returnedNote).toContain("P-2050 está devuelto y el total guardado no entra a la utilidad.");
    expect(notes.holdCancelado).toContain("Está cancelado");
    expect(notes.holdIncidencia).toContain("no suma como venta confirmada");
    expect(notes.holdDevuelto).toContain("no entra a la utilidad");
  });
});
