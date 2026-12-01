import { describe, expect, it } from "vitest";
import { resultCloseSheets } from "@/lib/commerce-rules-result-close-cases";

describe("precio de la ficha", () => {
  it("cierre con pedidos fuera del período", () => {
    const sheets = resultCloseSheets();
    for (const text of [
      "Fuera de este período", "P-2082", "La ficha también copia esos pedidos",
      "P-2083 guarda el costo en $40.000 y pasaría a $50.000", "Sigue pendiente: no entra al margen ni a la utilidad.",
      "el margen estimado y la utilidad no se mueven", "Fuera de este período, el margen estimado pasa de $30.000 a $20.000",
      "La ficha también copia esos pedidos. Esta vista no guarda el costo.",
      "No suma pendientes, cancelados, en incidencia ni devueltos.",
    ]) expect(sheets.outsideClose).toContain(text);
    for (const text of ["3001234567", "Calle 10"]) expect(sheets.outsideClose).not.toContain(text);
    expect(sheets.todoClose).not.toContain("fuera de este período");
  });
});
