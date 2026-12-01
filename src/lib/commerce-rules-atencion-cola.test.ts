import { describe, expect, it } from "vitest";
import { atencionColaSheets } from "@/lib/commerce-rules-atencion-cola-cases";

describe("cierre de pedidos", () => {
  it("la cola para copiar nombra el siguiente paso y deja fuera el celular", () => {
    const { sheet, heldSheet, preparingSheet } = atencionColaSheets();
    for (const text of ["Por atender · un pedido, un siguiente paso", "Se pueden confirmar (1)", "P-2001 · Ana Ruiz · Cali · Valle del Cauca", "Siguiente paso: Confirmar.", "no envía el mensaje"]) expect(sheet).toContain(text);
    for (const text of ["3001234567", "secreto-del-cliente", "Calle 10"]) expect(sheet).not.toContain(text);
    for (const text of ["Falta la talla o el tamaño (1)", "Falta la talla de Faja."]) expect(heldSheet).toContain(text);
    expect(heldSheet).not.toContain("Se pueden confirmar");
    for (const text of ["Por anotar despacho (1)", "Texto para Dropi. Copiarlo no crea el pedido:", "Celular: 3001234567", "Este texto no crea el pedido en Dropi"]) expect(preparingSheet).toContain(text);
    for (const text of ["secreto-del-cliente", "Se pueden confirmar"]) expect(preparingSheet).not.toContain(text);
  });
});
