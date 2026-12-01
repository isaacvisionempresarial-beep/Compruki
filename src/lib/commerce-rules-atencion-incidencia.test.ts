import { describe, expect, it } from "vitest";
import { attentionSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("deja la incidencia con motivo para resolver y el número tardío fuera del celular", () => {
    const open = order({
      status: "incidencia",
      number: "P-2012",
      id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      customerReason: "No estaba en la dirección",
      providerRef: "",
    });
    const openSheet = attentionSheetText([open], [], true);
    expect(openSheet).toContain("Lista para resolver la incidencia (1)");
    expect(openSheet).toContain("Siguiente paso: Resolver.");
    expect(openSheet).toContain("No la envía a Dropi.");
    expect(openSheet).toContain("También: aviso al cliente, número Dropi.");
    expect(openSheet).not.toContain("3001234567");
    expect(openSheet).not.toContain("Calle 10");

    const missingReason = order({
      status: "incidencia",
      number: "P-2013",
      id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      customerReason: "",
    });
    expect(attentionSheetText([missingReason], [], true)).toContain("Falta el motivo de la incidencia (1)");

    const closed = order({
      status: "entregado",
      number: "P-2014",
      id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
      collected: true,
      providerRef: "",
      customerNotifiedAt: "2026-11-20T18:00:00.000Z",
    });
    const closedSheet = attentionSheetText([closed], [], true);
    expect(closedSheet).toContain("Falta el número en un pedido ya cerrado (1)");
    expect(closedSheet).toContain("no crea otro pedido");
    expect(closedSheet).toContain("Celular: 3001234567");
    expect(closedSheet).not.toContain("Falta anotar el recaudo");
  });

  it("el aviso para copiar trae el mensaje y no el celular", () => {
    const delivered = order({
      status: "entregado",
      number: "P-2020",
      id: "dddddddd-dddd-4ddd-8ddd-dddddddddddd",
      collected: true,
      providerRef: "DP-20",
    });
    const sheet = attentionSheetText([delivered], [], true);
    expect(sheet).toContain("Falta avisarle al cliente (1)");
    expect(sheet).toContain("Siguiente paso: Marcar aviso.");
    expect(sheet).toContain("Mensaje para copiar. Copiarlo no lo envía:");
    expect(sheet).toContain("Hola Ana. Tu pedido P-2020:");
    expect(sheet).toContain("Nadie lo cobró en esta tienda.");
    expect(sheet).not.toContain("3001234567");
    expect(sheet).not.toContain("Calle 10");
    const blocked = order({
      status: "confirmado",
      number: "P-2021",
      id: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee",
      providerRef: "",
    });
    expect(attentionSheetText([blocked], [], true)).not.toContain("Hola Ana.");
  });
});
