import { describe, expect, it } from "vitest";
import { fichaDriftCaseNotes } from "@/lib/commerce-rules-ficha-drift-cases";
import { fichaDriftHoldChecks } from "@/lib/commerce-rules-ficha-drift-holds-checks";
import { expectAll } from "@/lib/commerce-rules-expect-text";
describe("precio de la ficha: pedidos fuera de la cuenta", () => {
  it("fichaDrift y accountHoldNote", () => {
    const notes = fichaDriftCaseNotes();
    expect([notes.pendingDrift.pendingNumbers, notes.confirmedPending, notes.holdConfirmado, notes.holdEntregado]).toEqual([["P-2045"], [], "", ""]);
    expectAll(fichaDriftHoldChecks(notes));
  });
});
