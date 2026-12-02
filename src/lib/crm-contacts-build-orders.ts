import { order } from "@/lib/crm-contacts-test-fixtures";

export const BUILD_ORDERS = [
  order({ number: "PED-1", phone: "3001234567", createdAt: "2026-01-01T10:00:00.000Z", customerName: "Ana" }),
  order({ number: "PED-2", phone: "57 300 123 4567", createdAt: "2026-02-01T10:00:00.000Z", customerName: "Ana Ríos", status: "incidencia" }),
  order({ number: "PED-3", phone: "3019998877", createdAt: "2026-01-15T10:00:00.000Z" }),
];
