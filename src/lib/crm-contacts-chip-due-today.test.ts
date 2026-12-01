import { describe, expect, it } from "vitest";
import { openFollowupChipForPhone } from "@/lib/crm-contacts";

describe("openFollowupChipForPhone", () => {
  it("marca dueToday y orderNumber", () => {
    const chip = openFollowupChipForPhone(
      [
        {
          id: "f-hoy",
          phone: "3001234567",
          note: "Llamar hoy",
          stage: "contactar",
          dueAt: "2026-11-28",
          priority: "normal",
          assignedTo: "u1",
          orderNumber: "P-9001",
          status: "open",
          createdAt: "2026-11-20T10:00:00.000Z",
        },
      ],
      "3001234567",
      "2026-11-28",
    );
    expect(chip).toMatchObject({
      id: "f-hoy",
      dueToday: true,
      dueLabel: "hoy",
      orderNumber: "P-9001",
      overdue: false,
    });
  });
});
