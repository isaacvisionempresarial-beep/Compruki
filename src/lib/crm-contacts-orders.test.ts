import { describe, expect, it } from "vitest";
import { recentOrdersForPhone } from "@/lib/crm-contacts";
import { order } from "@/lib/crm-contacts-fixtures";

describe("recentOrdersForPhone", () => {
  it("devuelve hasta 3 pedidos del mismo celular y cuenta el resto", () => {
    const rows = [1, 2, 3, 4].map((n) =>
      order({
        number: `P-100${n}`,
        phone: n === 4 ? "3010000000" : "3001234567",
        createdAt: `2026-0${n}-01T10:00:00.000Z`,
        status: "confirmado",
        total: 50_000,
      }),
    );
    rows.push(
      order({
        number: "P-2001",
        phone: "573001234567",
        createdAt: "2026-05-01T10:00:00.000Z",
        status: "en_transporte",
        total: 80_000,
      }),
    );
    const result = recentOrdersForPhone(rows, "573001234567");
    expect(result.shown.map((item) => item.number)).toEqual(["P-2001", "P-1003", "P-1002"]);
    expect(result.shown[0]).toMatchObject({ statusLabel: "En transporte", totalLabel: "$80.000" });
    expect(result.extra).toBe(1);
    expect(recentOrdersForPhone(rows, "3010000000").shown).toHaveLength(1);
    expect(recentOrdersForPhone(rows, "3010000000").extra).toBe(0);
  });
});
