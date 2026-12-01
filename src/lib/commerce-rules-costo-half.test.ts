import { describe, expect, it } from "vitest";
import {
  adoptCatalogCosts,
  attentionQueues,
  attentionSheetText,
  catalogCostMix,
  catalogCostSummary,
  orderCostCopyNote
} from "@/lib/store-order";
import { order } from "@/lib/commerce-rules-fixtures";

describe("precio de la ficha", () => {
  it("copia parcial de costo y cifras", () => {
    const bare = order({
      status: "confirmado",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 }],
    });
    const todayCost = [{ sku: "SKU-1", cost: 50_000, shipping: 8_000, commissions: 2_000 }];
    const halfGuide = [{ sku: "SKU-1", cost: 50_000, shipping: 9_000, commissions: 2_000 }];
    const half = order({
      status: "entregado",
      collected: true,
      number: "P-2108",
      providerRef: "DP-2108",
      customerNotifiedAt: "2026-11-20T16:00:00.000Z",
      id: "88888888-8888-4888-8888-888888888888",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitShipping: 8_000, unitCommissions: 2_000 }],
    });
    const halfAdopted = adoptCatalogCosts(half, halfGuide);
    expect(halfAdopted.mode).toBe("reemplazar");
    expect(catalogCostMix(half.lines, halfAdopted.lines).filled).toBe(true);
    expect(catalogCostMix(half.lines, halfAdopted.lines).replaced).toBe(true);
    const halfNote = orderCostCopyNote(half, halfGuide);
    expect(halfNote).toContain("Si las copias, anotas lo que falta y reemplazas lo que ya no coincide");
    expect(halfNote).toContain("Falta el costo de Faja, hoy en $50.000");
    expect(halfNote).toContain("El envío estimado de Faja pasaría de $8.000 a $9.000");
    expect(halfNote).toContain("hoy no cierra y quedaría en $19.000");
    expect(halfNote).toContain("Este pedido ya cuenta");
    expect(halfNote).toContain("La utilidad realizada hoy no cierra y quedaría en $19.000");
    expect(halfNote).not.toContain("Si las usas");
    expect(halfNote).not.toContain("3001234567");
    const halfQueues = attentionQueues([half], [], true, halfGuide);
    expect(halfQueues.map((queue) => queue.id)).toEqual(["cola-costo"]);
    expect(halfQueues[0]?.rows[0]?.cta).toBe("Copiar costo y cifras");
    expect(halfQueues[0]?.rows[0]?.note).toContain("anotas lo que falta y reemplazas lo que ya no coincide");
    expect(halfQueues[0]?.rows[0]?.also).toContain("costo de hoy");
    const halfSheet = attentionSheetText([half], [], true, [], halfGuide);
    expect(halfSheet).toContain("Siguiente paso: Copiar costo y cifras.");
    expect(halfSheet).toContain("la misma copia anota lo que falta y reemplaza lo que ya no coincide");
    expect(halfSheet).not.toContain("Ese costo no es el siguiente paso");
    expect(halfSheet).not.toContain("3001234567");
    expect(halfSheet).not.toContain("Calle 10");
    const halfOutside = order({
      status: "pendiente_confirmacion",
      number: "P-2109",
      lines: [{ sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1, unitShipping: 8_000, unitCommissions: 2_000 }],
    });
    const outsideMix = orderCostCopyNote(halfOutside, halfGuide);
    expect(outsideMix).toContain("anotas lo que falta y reemplazas lo que ya no coincide");
    expect(outsideMix).toContain("Este pedido sigue fuera");
    expect(outsideMix).toContain("El margen estimado y la utilidad no se mueven");
    expect(outsideMix).not.toContain("ya cuenta");
  });
});
