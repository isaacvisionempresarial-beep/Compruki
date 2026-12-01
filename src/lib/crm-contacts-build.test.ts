import { describe, expect, it } from "vitest";
import { buildCrmContacts } from "@/lib/crm-contacts";
import { order } from "@/lib/crm-contacts-test-fixtures";

describe("buildCrmContacts", () => {
  it("agrupa por teléfono y cuenta seguimientos", () => {
    const contacts = buildCrmContacts(
      [
        order({ number: "PED-1", phone: "3001234567", createdAt: "2026-01-01T10:00:00.000Z", customerName: "Ana" }),
        order({
          number: "PED-2",
          phone: "57 300 123 4567",
          createdAt: "2026-02-01T10:00:00.000Z",
          customerName: "Ana Ríos",
          status: "incidencia",
        }),
        order({ number: "PED-3", phone: "3019998877", createdAt: "2026-01-15T10:00:00.000Z" }),
      ],
      { "3001234567": 2 },
    );
    expect(contacts).toHaveLength(2);
    expect(contacts[0]?.phone).toBe("3001234567");
    expect(contacts[0]?.orderCount).toBe(2);
    expect(contacts[0]?.latestOrderNumber).toBe("PED-2");
    expect(contacts[0]?.openFollowups).toBe(2);
    expect(contacts[0]?.customerName).toBe("Ana Ríos");
  });
});
