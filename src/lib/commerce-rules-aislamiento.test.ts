import { describe, expect, it } from "vitest";
import { catalogToBackupCsv, ordersToBackupCsv } from "@/lib/commerce-backup";
import { foreignIds } from "@/lib/tenant-scope";
import { order } from "@/lib/commerce-rules-fixtures";

describe("aislamiento y respaldo", () => {
  it("rechaza un id de otra tienda y acepta los de la misma", () => {
    expect(foreignIds([{ id: "a", tenant_id: "piloto" }, { id: "b", tenant_id: "otra" }, { id: "c", tenant_id: null }], "piloto")).toEqual(["b", "c"]);
    expect(foreignIds([{ id: "a", tenant_id: "piloto" }], "piloto")).toEqual([]);
  });

  it("la copia de pedidos omite el enlace secreto y no trata el total como utilidad", () => {
    const csv = ordersToBackupCsv([
      order({
        status: "entregado",
        collected: true,
        customerName: "=Ana",
        internalNote: "nota interna",
      }),
    ]);
    expect(csv).toContain("P-2001");
    expect(csv).toContain("80000");
    expect(csv).toContain("30000");
    expect(csv).toContain("'=Ana");
    expect(csv).toContain("nota interna");
    expect(csv).not.toContain("secreto-del-cliente");
    expect(csv).not.toContain("22222222-2222-4222-8222-222222222222");
  });

  it("la copia de fichas guarda el precio publicado y el margen estimado aparte", () => {
    const csv = catalogToBackupCsv([
      {
        sku: "SKU-1",
        title: "Faja",
        price: 80_000,
        cost: 40_000,
        shipping: 8_000,
        commissions: 2_000,
        published: true,
        available: true,
        externalRef: "",
      },
    ]);
    expect(csv).toContain("precio_publicado,costo,envio_estimado,comisiones,margen_estimado");
    expect(csv).toContain("80000,40000,8000,2000,30000");
    expect(csv).toContain("Publicado");
  });
});
