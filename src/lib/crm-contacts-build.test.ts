import { describe, expect, it } from "vitest";
import { buildCrmContacts } from "@/lib/crm-contacts";
import { BUILD_ORDERS } from "@/lib/crm-contacts-build-orders";

describe("buildCrmContacts", () => {
  it("agrupa por teléfono y cuenta seguimientos", () => {
    const contacts = buildCrmContacts(BUILD_ORDERS, { "3001234567": 2 });
    expect(contacts).toHaveLength(2);
    expect(contacts[0]?.phone).toBe("3001234567");
    expect(contacts[0]?.orderCount).toBe(2);
    expect(contacts[0]?.latestOrderNumber).toBe("PED-2");
    expect(contacts[0]?.openFollowups).toBe(2);
    expect(contacts[0]?.customerName).toBe("Ana Ríos");
  });
});
