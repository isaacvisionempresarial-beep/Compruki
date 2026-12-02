import { describe, expect, it } from "vitest";
import { shouldInheritConversationAssignee, shouldInheritConversationStage } from "@/lib/crm-contacts";
describe("shouldInheritConversationAssignee", () => {
  it("mueve libres y del dueño anterior, no de otro compañero", () => {
    expect([["", "user-a"], ["user-a", "user-a"], ["user-b", "user-a"], ["user-b", ""]].map(([now, before]) => shouldInheritConversationAssignee(now, before))).toEqual([true, true, false, false]);
  });
});
describe("shouldInheritConversationStage", () => {
  it("solo mueve seguimientos que espejaban la etapa anterior del chat", () => {
    expect([["contactar", "contactar"], ["espera", "contactar"], ["", "nuevo"]].map(([now, before]) => shouldInheritConversationStage(now, before))).toEqual([true, false, true]);
  });
});
