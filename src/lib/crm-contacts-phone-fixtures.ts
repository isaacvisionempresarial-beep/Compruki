import { order } from "@/lib/crm-contacts-test-fixtures";

export function recentOrdersPhoneRows() {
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
  return rows;
}
