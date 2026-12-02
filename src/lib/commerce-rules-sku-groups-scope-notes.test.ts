import { describe, expect, it } from "vitest";
import { buildSkuGroupsCase } from "@/lib/commerce-rules-sku-groups-fixtures";

describe("precio de la ficha", () => {
  it("catalogDriftText scope", () => {
    const c = buildSkuGroupsCase();
    expect(c.groupNote).toContain("P-2062 sigue fuera de la cuenta");
    expect(c.groupNote).not.toContain("3001234567");
    expect(c.emptyNote).toBe("");
    expect(c.planned).toContain("P-2060 ya cuenta");
    expect(c.planned).toContain("un botón para los que ya cuentan y otro para los que siguen fuera");
    expect(c.scopes).toMatchObject({ confirmado: "cuentan", en_transporte: "cuentan", entregado: "cuentan", pendiente: "fuera", cancelado: "fuera", incidencia: "fuera", devuelto: "fuera", empty: null });
  });
});
