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

describe("indexOpenFollowupChipsByPhone", () => {
  it("indexa por últimos 10 dígitos el seguimiento más urgente", () => {
    const map = indexOpenFollowupChipsByPhone(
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
          phone: "3019998877",
          note: "Otro",
          stage: "nuevo",
          dueAt: "2026-12-05",
          priority: "normal",
          status: "open",
          createdAt: "2026-11-21T10:00:00.000Z",
        },
        {
          id: "f4",
          phone: "3011112233",
          note: "Cerrado",
          stage: "nuevo",
          dueAt: "2026-10-01",
          priority: "high",
          status: "done",
          createdAt: "2026-11-21T10:00:00.000Z",
        },
      ],
      "2026-11-28",
    );
    expect(Object.keys(map).sort()).toEqual(["3001234567", "3019998877"]);
    expect(map["3001234567"]).toMatchObject({ id: "f2", overdue: true, high: true });
    expect(map["3019998877"]).toMatchObject({ id: "f3", overdue: false });
  });
});
