import { describe, expect, it } from "vitest";
import { catalogToBackupCsv, ordersToBackupCsv } from "@/lib/commerce-backup";
import { foreignIds } from "@/lib/tenant-scope";
import { order } from "@/lib/commerce-rules-fixtures";
import { expectText } from "@/lib/commerce-rules-expect-text";
import { CATALOG_BACKUP_ROW, CATALOG_CSV_HAS, ORDER_CSV_HAS, ORDER_CSV_LACKS } from "@/lib/commerce-rules-aislamiento-fixtures";
describe("aislamiento y respaldo", () => {
  it("rechaza un id de otra tienda y acepta los de la misma", () => { expect(foreignIds([{ id: "a", tenant_id: "piloto" }, { id: "b", tenant_id: "otra" }, { id: "c", tenant_id: null }], "piloto")).toEqual(["b", "c"]); expect(foreignIds([{ id: "a", tenant_id: "piloto" }], "piloto")).toEqual([]); });
  it("la copia de pedidos omite el enlace secreto y no trata el total como utilidad", () => {
    expectText(ordersToBackupCsv([order({ status: "entregado", collected: true, customerName: "=Ana", internalNote: "nota interna" })]), ORDER_CSV_HAS, ORDER_CSV_LACKS);
  });
  it("la copia de fichas guarda el precio publicado y el margen estimado aparte", () => { expectText(catalogToBackupCsv([CATALOG_BACKUP_ROW]), CATALOG_CSV_HAS); });
});
