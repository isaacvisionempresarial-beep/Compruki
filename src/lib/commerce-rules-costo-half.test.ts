import { describe, expect, it } from "vitest";
import { buildCostoHalfCase } from "@/lib/commerce-rules-costo-half-case";

describe("precio de la ficha", () => {
  it("copia parcial de costo y cifras", () => {
    const { halfAdopted, halfNote, halfQueues, halfSheet, outsideMix, mix } = buildCostoHalfCase();
    expect(halfAdopted.mode).toBe("reemplazar");
    expect(mix.filled).toBe(true);
    expect(mix.replaced).toBe(true);
    expect(halfNote).toContain("Si las copias, anotas lo que falta y reemplazas lo que ya no coincide");
    expect(halfNote).toContain("Falta el costo de Faja, hoy en $50.000");
    expect(halfNote).toContain("El envío estimado de Faja pasaría de $8.000 a $9.000");
    expect(halfNote).toContain("hoy no cierra y quedaría en $19.000");
    expect(halfNote).toContain("Este pedido ya cuenta");
    expect(halfNote).toContain("La utilidad realizada hoy no cierra y quedaría en $19.000");
    expect(halfNote).not.toContain("Si las usas");
    expect(halfNote).not.toContain("3001234567");
    expect(halfQueues.map((queue) => queue.id)).toEqual(["cola-costo"]);
    expect(halfQueues[0]?.rows[0]?.cta).toBe("Copiar costo y cifras");
    expect(halfQueues[0]?.rows[0]?.note).toContain("anotas lo que falta y reemplazas lo que ya no coincide");
    expect(halfQueues[0]?.rows[0]?.also).toContain("costo de hoy");
    expect(halfSheet).toContain("Siguiente paso: Copiar costo y cifras.");
    expect(halfSheet).toContain("la misma copia anota lo que falta y reemplaza lo que ya no coincide");
    expect(halfSheet).not.toContain("Ese costo no es el siguiente paso");
    expect(halfSheet).not.toContain("3001234567");
    expect(halfSheet).not.toContain("Calle 10");
    expect(outsideMix).toContain("anotas lo que falta y reemplazas lo que ya no coincide");
    expect(outsideMix).toContain("Este pedido sigue fuera");
    expect(outsideMix).toContain("El margen estimado y la utilidad no se mueven");
    expect(outsideMix).not.toContain("ya cuenta");
  });
});
