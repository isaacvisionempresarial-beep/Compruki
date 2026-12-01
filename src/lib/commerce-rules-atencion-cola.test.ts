import { describe, expect, it } from "vitest";
import { atencionColaSheets } from "@/lib/commerce-rules-atencion-cola-cases";

describe("cierre de pedidos", () => {
  it("la cola para copiar nombra el siguiente paso y deja fuera el celular", () => {
    const { sheet, heldSheet, preparingSheet } = atencionColaSheets();
    expect(sheet).toContain("Por atender · un pedido, un siguiente paso");
    expect(sheet).toContain("Se pueden confirmar (1)");
    expect(sheet).toContain("P-2001 · Ana Ruiz · Cali · Valle del Cauca");
    expect(sheet).toContain("Siguiente paso: Confirmar.");
    expect(sheet).toContain("no envía el mensaje");
    expect(sheet).not.toContain("3001234567");
    expect(sheet).not.toContain("secreto-del-cliente");
    expect(sheet).not.toContain("Calle 10");
    expect(heldSheet).toContain("Falta la talla o el tamaño (1)");
    expect(heldSheet).toContain("Falta la talla de Faja.");
    expect(heldSheet).not.toContain("Se pueden confirmar");
    expect(preparingSheet).toContain("Por anotar despacho (1)");
    expect(preparingSheet).toContain("Texto para Dropi. Copiarlo no crea el pedido:");
    expect(preparingSheet).toContain("Celular: 3001234567");
    expect(preparingSheet).toContain("Este texto no crea el pedido en Dropi");
    expect(preparingSheet).not.toContain("secreto-del-cliente");
    expect(preparingSheet).not.toContain("Se pueden confirmar");
  });
});
