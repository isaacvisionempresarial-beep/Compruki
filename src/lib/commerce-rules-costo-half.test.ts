import { describe, expect, it } from "vitest";
import { buildCostoHalfCase } from "@/lib/commerce-rules-costo-half-case";
import { costoHalfChecks } from "@/lib/commerce-rules-costo-half-checks";
import { expectAll } from "@/lib/commerce-rules-expect-text";
describe("precio de la ficha", () => {
  it("copia parcial de costo y cifras", () => {
    const c = buildCostoHalfCase(), row = c.halfQueues[0]?.rows[0];
    expect([c.halfAdopted.mode, c.mix.filled, c.mix.replaced, c.halfQueues.map((queue) => queue.id)]).toEqual(["reemplazar", true, true, ["cola-costo"]]);
    expect(row?.cta).toBe("Copiar costo y cifras");
    expect(row?.note).toContain("anotas lo que falta y reemplazas lo que ya no coincide");
    expect(row?.also).toContain("costo de hoy");
    expectAll(costoHalfChecks(c));
  });
});
