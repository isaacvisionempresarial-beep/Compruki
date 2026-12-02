import { describe, expect, it } from "vitest";
import { buildPrecioDriftCase } from "@/lib/commerce-rules-precio-drift-case";

describe("precio de la ficha", () => {
  it("hoja de pedidos contados y cierre con la ficha movida", () => {
    const c = buildPrecioDriftCase();
    for (const text of ["Siguiente paso: Preparar paquete.", "No hay botón para reescribir ese precio", "Este pedido ya cuenta: el margen estimado y la utilidad siguen con el precio guardado."]) expect(c.countedSheet).toContain(text);
    expect(c.staySame).toBe(""); expect(c.stayMoved).toContain("ya cuenta");
    expect(c.stayPending).toContain("sigue fuera"); expect(c.stayPending).not.toContain("ya cuenta");
    for (const text of ["No hay botón para reescribir ese precio", "El cierre sigue con el total guardado", "P-2031. La ficha de Faja hoy está en $90.000", "guardó $80.000", "Registrados: $80.000"]) expect(c.closeMoved).toContain(text);
    for (const sheet of [c.movedSheet, c.countedSheet, c.closeMoved]) for (const text of ["3001234567", "Calle 10"]) expect(sheet).not.toContain(text);
    for (const text of [c.closeSame, c.closeBare]) expect(text).not.toContain("hoy está en");
  });
});
