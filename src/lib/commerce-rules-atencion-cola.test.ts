import { describe, expect, it } from "vitest";
import { attentionSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("la cola para copiar nombra el siguiente paso y deja fuera el celular", () => {
    const ready = order({ status: "pendiente_confirmacion", number: "P-2001" });
    const sheet = attentionSheetText([ready], [], true);
    expect(sheet).toContain("Por atender · un pedido, un siguiente paso");
    expect(sheet).toContain("Se pueden confirmar (1)");
    expect(sheet).toContain("P-2001 · Ana Ruiz · Cali · Valle del Cauca");
    expect(sheet).toContain("Siguiente paso: Confirmar.");
    expect(sheet).toContain("no envía el mensaje");
    expect(sheet).not.toContain("3001234567");
    expect(sheet).not.toContain("secreto-del-cliente");
    expect(sheet).not.toContain("Calle 10");
    const held = order({
      status: "pendiente_confirmacion",
      number: "P-2003",
      id: "55555555-5555-4555-8555-555555555555",
      lines: [
        {
          sku: "SKU-1",
          title: "Faja",
          unitPrice: 80_000,
          quantity: 1,
          variant: "",
          unitCost: 40_000,
          unitShipping: 8_000,
          unitCommissions: 2_000,
        },
      ],
    });
    const heldSheet = attentionSheetText([held], [{ sku: "SKU-1", variants: ["M"], sizeKind: "talla" }], false);
    expect(heldSheet).toContain("Falta la talla o el tamaño (1)");
    expect(heldSheet).toContain("Falta la talla de Faja.");
    expect(heldSheet).not.toContain("Se pueden confirmar");
    const preparing = order({
      status: "en_preparacion",
      number: "P-2010",
      id: "66666666-6666-4666-8666-666666666666",
      providerRef: "DP-10",
    });
    const preparingSheet = attentionSheetText([preparing], [], true);
    expect(preparingSheet).toContain("Por anotar despacho (1)");
    expect(preparingSheet).toContain("Texto para Dropi. Copiarlo no crea el pedido:");
    expect(preparingSheet).toContain("Celular: 3001234567");
    expect(preparingSheet).toContain("Este texto no crea el pedido en Dropi");
    expect(preparingSheet).not.toContain("secreto-del-cliente");
    expect(preparingSheet).not.toContain("Se pueden confirmar");
  });
});
