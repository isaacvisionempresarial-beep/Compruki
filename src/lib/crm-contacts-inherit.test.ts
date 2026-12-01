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

describe("shouldInheritConversationAssignee", () => {
  it("mueve libres y del dueño anterior, no de otro compañero", () => {
    expect(shouldInheritConversationAssignee("", "user-a")).toBe(true);
    expect(shouldInheritConversationAssignee("user-a", "user-a")).toBe(true);
    expect(shouldInheritConversationAssignee("user-b", "user-a")).toBe(false);
    expect(shouldInheritConversationAssignee("user-b", "")).toBe(false);
  });
});

describe("shouldInheritConversationStage", () => {
  it("solo mueve seguimientos que espejaban la etapa anterior del chat", () => {
    expect(shouldInheritConversationStage("contactar", "contactar")).toBe(true);
    expect(shouldInheritConversationStage("espera", "contactar")).toBe(false);
    expect(shouldInheritConversationStage("", "nuevo")).toBe(true);
  });
});

describe("shouldMirrorFollowup*ToConversation", () => {
  it("no roba chat ajeno ni etapa divergida", () => {
    expect(shouldMirrorFollowupAssigneeToConversation("", "user-a")).toBe(true);
    expect(shouldMirrorFollowupAssigneeToConversation("user-a", "user-a")).toBe(true);
    expect(shouldMirrorFollowupAssigneeToConversation("user-b", "user-a")).toBe(false);
    expect(shouldMirrorFollowupStageToConversation("contactar", "contactar")).toBe(true);
    expect(shouldMirrorFollowupStageToConversation("espera", "contactar")).toBe(false);
  });
});
