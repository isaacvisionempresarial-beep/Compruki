import { describe, expect, it } from "vitest";
import {
  buildCrmContacts,
  compareOpenFollowupsByUrgency,
  indexOpenFollowupChipsByPhone,
  missingCrmPhonesNotInList,
  normalizeCrmPhone,
  openFollowupChipForPhone,
  openFollowupChipsForPhone,
  phonesMatchLast10,
  recentOrdersForPhone,
  shouldInheritConversationAssignee,
  shouldInheritConversationStage,
  shouldMirrorFollowupAssigneeToConversation,
  shouldMirrorFollowupStageToConversation,
  type PhoneFollowupChip,
} from "@/lib/crm-contacts";
import { order } from "@/lib/crm-contacts-test-fixtures";

describe("missingCrmPhonesNotInList", () => {
  it("prioriza vencidos y omite celulares ya presentes", () => {
    const chip = (partial: Partial<PhoneFollowupChip> & Pick<PhoneFollowupChip, "id">): PhoneFollowupChip => ({
      id: partial.id,
      note: partial.note ?? "",
      stage: partial.stage ?? "nuevo",
      stageLabel: partial.stageLabel ?? "Lead",
      dueAt: partial.dueAt ?? null,
      dueLabel: partial.dueLabel ?? "",
      priority: partial.priority ?? "normal",
      assignedTo: partial.assignedTo ?? "",
      orderNumber: partial.orderNumber ?? "",
      overdue: Boolean(partial.overdue),
      dueToday: Boolean(partial.dueToday),
      high: Boolean(partial.high),
      openCount: partial.openCount ?? 1,
    });
    const missing = missingCrmPhonesNotInList(
      {
        "3001112233": chip({ id: "a", dueToday: true, dueAt: "2026-11-29", dueLabel: "hoy" }),
        "3004445566": chip({ id: "b", overdue: true, dueAt: "2026-11-01", dueLabel: "vencido" }),
        "3007778899": chip({ id: "c", high: true, dueAt: "2026-12-01", dueLabel: "12/01" }),
        "3000000001": chip({ id: "d", dueAt: null }),
      },
      ["573001112233", "3019998877"],
      3,
    );
    expect(missing).toEqual(["3004445566", "3007778899", "3000000001"]);
  });
});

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
