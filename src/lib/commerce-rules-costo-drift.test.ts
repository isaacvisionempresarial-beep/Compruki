import { describe, expect, it } from "vitest";
import { costoDriftCaseNotes } from "@/lib/commerce-rules-costo-drift-cases";
import { costoDriftChecks } from "@/lib/commerce-rules-costo-drift-checks";
import { expectAll } from "@/lib/commerce-rules-expect-text";
describe("precio de la ficha", () => {
  it("avisa si el costo de la ficha ya no es el guardado", () => {
    const notes = costoDriftCaseNotes();
    expect([notes.sameLen, notes.bareLen, notes.emptyLen]).toEqual([0, 0, 0]);
    expectAll(costoDriftChecks(notes));
  });
});
