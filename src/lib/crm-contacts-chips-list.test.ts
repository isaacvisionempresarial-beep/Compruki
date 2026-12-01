import { describe, expect, it } from "vitest";
import { openFollowupChipsForPhone } from "@/lib/crm-contacts";

describe("openFollowupChipsForPhone", () => {
  it("lista todos los abiertos del celular en orden de urgencia", () => {
    const chips = openFollowupChipsForPhone(
      [
        {
          id: "f1",
          phone: "3001234567",
          note: "Normal",
          stage: "espera",
          dueAt: "2026-12-01",
          priority: "normal",
          status: "open",
          createdAt: "2026-11-01T10:00:00.000Z",
        },
        {
          id: "f2",
          phone: "573001234567",
          note: "Urgente",
          stage: "postventa",
          dueAt: "2026-11-01",
          priority: "high",
          status: "open",
          createdAt: "2026-11-20T10:00:00.000Z",
        },
        {
          id: "f3",
          phone: "3001234567",
          note: "Cerrado",
          stage: "nuevo",
          dueAt: "2026-10-01",
          priority: "high",
          status: "done",
          createdAt: "2026-11-21T10:00:00.000Z",
        },
      ],
      "573001234567",
      "2026-11-28",
    );
    expect(chips.map((item) => item.id)).toEqual(["f2", "f1"]);
    expect(chips[0]?.openCount).toBe(2);
    expect(chips[1]?.openCount).toBe(2);
  });
});
