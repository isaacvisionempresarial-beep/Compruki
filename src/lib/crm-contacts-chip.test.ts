import { describe, expect, it } from "vitest";
import { openFollowupChipForPhone, openFollowupChipsForPhone } from "@/lib/crm-contacts";

describe("openFollowupChipForPhone", () => {
  it("prioriza vencido y alta, y cuenta abiertos del celular", () => {
    const chip = openFollowupChipForPhone(
      [
        {
          id: "f1",
          phone: "3001234567",
          note: "Llamar mañana",
          stage: "espera",
          dueAt: "2026-12-01",
          priority: "normal",
          status: "open",
          createdAt: "2026-11-01T10:00:00.000Z",
        },
        {
          id: "f2",
          phone: "573001234567",
          note: "Cliente molesto por demora del envío a Medellín y pide novedad urgente del pedido",
          stage: "postventa",
          dueAt: "2026-11-01",
          priority: "high",
          status: "open",
          createdAt: "2026-11-20T10:00:00.000Z",
        },
        {
          id: "f3",
          phone: "3019998877",
          note: "Otro",
          stage: "nuevo",
          dueAt: "2026-10-01",
          priority: "high",
          status: "open",
          createdAt: "2026-11-21T10:00:00.000Z",
        },
      ],
      "573001234567",
      "2026-11-28",
    );
    expect(chip).toMatchObject({
      id: "f2",
      stage: "postventa",
      stageLabel: "Postventa",
      dueAt: "2026-11-01",
      dueLabel: "vencido",
      priority: "high",
      assignedTo: "",
      orderNumber: "",
      overdue: true,
      dueToday: false,
      high: true,
      openCount: 2,
    });
    expect(chip?.note).toContain("Cliente molesto");
    expect(chip?.note.length).toBeGreaterThan(40);
  });
});
