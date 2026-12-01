import { describe, expect, it } from "vitest";
import { buildCostoHalfCase } from "@/lib/commerce-rules-costo-half-case";
import { HALF_NOTE_TEXTS, OUTSIDE_MIX_TEXTS } from "@/lib/commerce-rules-costo-half-expectations";

describe("precio de la ficha", () => {
  it("copia parcial de costo y cifras", () => {
    const { halfAdopted, halfNote, halfQueues, halfSheet, outsideMix, mix } = buildCostoHalfCase();
    expect(halfAdopted.mode).toBe("reemplazar");
    expect(mix.filled).toBe(true);
    expect(mix.replaced).toBe(true);
    for (const text of HALF_NOTE_TEXTS) expect(halfNote).toContain(text);
    for (const text of ["Si las usas", "3001234567"]) expect(halfNote).not.toContain(text);
    expect(halfQueues.map((queue) => queue.id)).toEqual(["cola-costo"]);
    expect(halfQueues[0]?.rows[0]?.cta).toBe("Copiar costo y cifras");
    expect(halfQueues[0]?.rows[0]?.note).toContain("anotas lo que falta y reemplazas lo que ya no coincide");
    expect(halfQueues[0]?.rows[0]?.also).toContain("costo de hoy");
    expect(halfSheet).toContain("Siguiente paso: Copiar costo y cifras.");
    expect(halfSheet).toContain("la misma copia anota lo que falta y reemplaza lo que ya no coincide");
    for (const text of ["Ese costo no es el siguiente paso", "3001234567", "Calle 10"]) expect(halfSheet).not.toContain(text);
    for (const text of OUTSIDE_MIX_TEXTS) expect(outsideMix).toContain(text);
    expect(outsideMix).not.toContain("ya cuenta");
  });
});
