import { describe, expect, it } from "vitest";
import { buildPrecioDriftCase } from "@/lib/commerce-rules-precio-drift-case";

describe("precio de la ficha", () => {
  it("avisa si la ficha de hoy ya no es el precio guardado", () => {
    const c = buildPrecioDriftCase();
    expect([c.sameDrift, c.emptyDrift]).toEqual([[], []]);
    expect(c.moved).toEqual([{ sku: "SKU-1", title: "Faja", stored: 80_000, current: 90_000 }]);
    for (const text of ["hoy está en $90.000", "guardó $80.000", "no reescribe el total guardado"]) expect(c.movedNote).toContain(text);
    for (const text of ["hoy está en", "3001234567"]) expect(c.sameSheet).not.toContain(text);
    for (const text of ["hoy está en $90.000", "guardó $80.000", "no reescribe el total guardado", "Copiarlos no reescribe el total.", "No hay botón para reescribir ese precio", "Este pedido sigue fuera: el margen estimado y la utilidad no lo usan."]) expect(c.movedSheet).toContain(text);
    expect(c.movedSheet).not.toContain("ya cuenta");
  });
});
