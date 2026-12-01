import { describe, expect, it } from "vitest";
import { attentionSheetText } from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("cierre de pedidos", () => {
  it("sigue el pedido confirmado hasta el recaudo, sin enviarlo a Dropi", () => {
    const blocked = order({ status: "confirmado", number: "P-2008", id: "77777777-7777-4777-8777-777777777777", providerRef: "" });

    const blockedSheet = attentionSheetText([blocked], [], true);
    for (const text of ["Falta el número de Dropi (1)", "Siguiente paso: Anotar número.", "Texto para Dropi. Copiarlo no crea el pedido:", "Celular: 3001234567", "Dirección: Calle 10"]) expect(blockedSheet).toContain(text);
    expect(blockedSheet).not.toContain("secreto-del-cliente");

    const traveling = order({ status: "en_transporte", number: "P-2009", id: "88888888-8888-4888-8888-888888888888", providerRef: "DP-9" });
    const travelingSheet = attentionSheetText([traveling], [], true);
    for (const text of ["Por marcar entregado (1)", "no cobra", "recaudo sigue pendiente"]) expect(travelingSheet).toContain(text);
    expect(travelingSheet).not.toContain("Celular:");

    const delivered = order({ status: "entregado", number: "P-2011", id: "99999999-9999-4999-8999-999999999999", collected: false, providerRef: "DP-11", customerNotifiedAt: "2026-11-20T18:00:00.000Z" });
    const ownerSheet = attentionSheetText([delivered], [], true);
    for (const text of ["Falta anotar el recaudo (1)", "Siguiente paso: Marcar cobrado.", "no es un cobro de este sitio"]) expect(ownerSheet).toContain(text);
    expect(ownerSheet).not.toContain("Celular:");
    const operatorSheet = attentionSheetText([delivered], [], false);
    expect(operatorSheet).toContain("Lo marca el propietario");
    expect(operatorSheet).toContain("Siguiente paso: Ver pedido.");
  });
});
