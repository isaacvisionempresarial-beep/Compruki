import { describe, expect, it } from "vitest";
import { buildCostoHalfCase } from "@/lib/commerce-rules-costo-half-case";

describe("precio de la ficha", () => {
  it("copia parcial de costo y cifras", () => {
    const { halfAdopted, halfNote, halfQueues, halfSheet, outsideMix, mix } = buildCostoHalfCase();
    expect(halfAdopted.mode).toBe("reemplazar");
    expect(mix.filled).toBe(true);
    expect(mix.replaced).toBe(true);
    for (const text of [
      "Si las copias, anotas lo que falta y reemplazas lo que ya no coincide", "Falta el costo de Faja, hoy en $50.000",
      "El envío estimado de Faja pasaría de $8.000 a $9.000", "hoy no cierra y quedaría en $19.000", "Este pedido ya cuenta",
      "La utilidad realizada hoy no cierra y quedaría en $19.000",
    ]) expect(halfNote).toContain(text);
    for (const text of ["Si las usas", "3001234567"]) expect(halfNote).not.toContain(text);
    expect(halfQueues.map((queue) => queue.id)).toEqual(["cola-costo"]);
    expect(halfQueues[0]?.rows[0]?.cta).toBe("Copiar costo y cifras");
    expect(halfQueues[0]?.rows[0]?.note).toContain("anotas lo que falta y reemplazas lo que ya no coincide");
    expect(halfQueues[0]?.rows[0]?.also).toContain("costo de hoy");
    expect(halfSheet).toContain("Siguiente paso: Copiar costo y cifras.");
    expect(halfSheet).toContain("la misma copia anota lo que falta y reemplaza lo que ya no coincide");
    for (const text of ["Ese costo no es el siguiente paso", "3001234567", "Calle 10"]) expect(halfSheet).not.toContain(text);
    for (const text of ["anotas lo que falta y reemplazas lo que ya no coincide", "Este pedido sigue fuera", "El margen estimado y la utilidad no se mueven"]) expect(outsideMix).toContain(text);
    expect(outsideMix).not.toContain("ya cuenta");
  });
});
