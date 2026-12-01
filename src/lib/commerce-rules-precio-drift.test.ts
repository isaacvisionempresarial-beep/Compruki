import { describe, expect, it } from "vitest";
import { buildPrecioDriftCase } from "@/lib/commerce-rules-precio-drift-case";

describe("precio de la ficha", () => {
  it("avisa si la ficha de hoy ya no es el precio guardado", () => {
    const c = buildPrecioDriftCase();
    expect(c.sameDrift).toHaveLength(0);
    expect(c.moved).toEqual([{ sku: "SKU-1", title: "Faja", stored: 80_000, current: 90_000 }]);
    for (const text of ["hoy está en $90.000", "guardó $80.000", "no reescribe el total guardado"]) expect(c.movedNote).toContain(text);
    expect(c.emptyDrift).toHaveLength(0);
    expect(c.sameSheet).not.toContain("hoy está en");
    expect(c.sameSheet).not.toContain("3001234567");
    for (const text of ["hoy está en $90.000", "guardó $80.000", "no reescribe el total guardado", "Copiarlos no reescribe el total.", "No hay botón para reescribir ese precio", "Este pedido sigue fuera: el margen estimado y la utilidad no lo usan."]) expect(c.movedSheet).toContain(text);
    expect(c.movedSheet).not.toContain("ya cuenta");
    for (const text of ["3001234567", "Calle 10"]) expect(c.movedSheet).not.toContain(text);
    expect(c.countedSheet).toContain("Siguiente paso: Preparar paquete.");
    expect(c.countedSheet).toContain("No hay botón para reescribir ese precio");
    expect(c.countedSheet).toContain("Este pedido ya cuenta: el margen estimado y la utilidad siguen con el precio guardado.");
    for (const text of ["3001234567", "Calle 10"]) expect(c.countedSheet).not.toContain(text);
    expect(c.staySame).toBe("");
    expect(c.stayMoved).toContain("ya cuenta");
    expect(c.stayPending).toContain("sigue fuera");
    expect(c.stayPending).not.toContain("ya cuenta");
    expect(c.closeMoved).toContain("No hay botón para reescribir ese precio");
    expect(c.closeMoved).toContain("El cierre sigue con el total guardado");
    expect(c.closeMoved).toContain("P-2031. La ficha de Faja hoy está en $90.000");
    expect(c.closeMoved).toContain("guardó $80.000");
    expect(c.closeMoved).toContain("Registrados: $80.000");
    for (const text of ["3001234567", "Calle 10"]) expect(c.closeMoved).not.toContain(text);
    for (const text of [c.closeSame, c.closeBare]) expect(text).not.toContain("hoy está en");
  });
});
