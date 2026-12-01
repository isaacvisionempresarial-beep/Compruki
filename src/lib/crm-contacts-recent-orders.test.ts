import { describe, expect, it } from "vitest";
import { recentOrdersForPhone } from "@/lib/crm-contacts";
import { recentOrdersPhoneRows } from "@/lib/crm-contacts-phone-fixtures";

describe("recentOrdersForPhone", () => {
  it("devuelve hasta 3 pedidos del mismo celular y cuenta el resto", () => {
    const rows = recentOrdersPhoneRows();
    const result = recentOrdersForPhone(rows, "573001234567");
    expect(result.shown.map((item) => item.number)).toEqual(["P-2001", "P-1003", "P-1002"]);
    expect(result.shown[0]).toMatchObject({ statusLabel: "En transporte", totalLabel: "$80.000" });
    expect(result.extra).toBe(1);
    expect(recentOrdersForPhone(rows, "3010000000").shown).toHaveLength(1);
    expect(recentOrdersForPhone(rows, "3010000000").extra).toBe(0);
  });
});
