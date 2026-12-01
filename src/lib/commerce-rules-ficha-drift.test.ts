import { describe, expect, it } from "vitest";
import { fichaDriftCaseNotes } from "@/lib/commerce-rules-ficha-drift-cases";

describe("precio de la ficha", () => {
  it("fichaDrift y accountHoldNote", () => {
    const notes = fichaDriftCaseNotes();
    expect(notes.sameNote).toBe("");
    expect(notes.fichaPrice.priceNumbers).toEqual(["P-2040"]);
    expect(notes.priceNote).toContain("está en $90.000");
    expect(notes.priceNote).toContain("1 pedido guardó $80.000");
    expect(notes.priceNote).toContain("no reescribe el total");
    expect(notes.fichaCost.priceNumbers).toEqual([]);
    expect(notes.fichaCost.costNumbers).toEqual(["P-2040"]);
    expect(notes.costNote).toContain("el costo en $50.000");
    expect(notes.costNote).toContain("Ese pedido guardó el costo en $40.000");
    expect(notes.costNote).toContain("El total guardado no cambia.");
    expect(notes.costNote).not.toContain("3001234567");
    expect(notes.shippingNote).toContain("el envío estimado en $9.000");
    expect(notes.shippingNote).toContain("el envío estimado en $8.000");
    expect(notes.mixedNote).toContain("el costo en cifras distintas");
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
