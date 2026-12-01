import { describe, expect, it } from "vitest";
import { buildSkuGroupsCase } from "@/lib/commerce-rules-sku-groups-fixtures";

describe("precio de la ficha", () => {
  it("catalogDriftText grupos y scope", () => {
    const c = buildSkuGroupsCase();
    expect(c.copied).toContain("Faja (SKU-1)");
    expect(c.copied).toContain("1 pedido guardó $80.000");
    expect(c.copied).toContain("P-2045 sigue pendiente");
    expect(c.copied).toContain("no reescribe los pedidos");
    expect(c.copied).not.toContain("3001234567");
    expect(c.copied).not.toContain("Calle 10");
    expect(c.samePrice).toBe("");
    expect(c.groups.counted).toEqual(["P-2060", "P-2061"]);
    expect(c.groups.collected).toEqual(["P-2061"]);
    expect(c.groups.outside).toEqual(["P-2062"]);
    expect(c.groupNote).toContain("P-2060 y P-2061 ya cuentan");
    expect(c.groupNote).toContain("P-2061 ya está cobrado");
    expect(c.groupNote).toContain("No es un cobro nuevo");
    expect(c.groupNote).toContain("P-2062 sigue fuera de la cuenta");
    expect(c.groupNote).not.toContain("3001234567");
    expect(c.emptyNote).toBe("");
    expect(c.planned).toContain("P-2060 ya cuenta");
    expect(c.planned).toContain("un botón para los que ya cuentan y otro para los que siguen fuera");
    expect(c.scopes.confirmado).toBe("cuentan");
    expect(c.scopes.en_transporte).toBe("cuentan");
    expect(c.scopes.entregado).toBe("cuentan");
    expect(c.scopes.pendiente).toBe("fuera");
    expect(c.scopes.cancelado).toBe("fuera");
    expect(c.scopes.incidencia).toBe("fuera");
    expect(c.scopes.devuelto).toBe("fuera");
    expect(c.scopes.empty).toBeNull();
  });
});
