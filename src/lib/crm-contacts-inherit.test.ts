import { describe, expect, it } from "vitest";
import { shouldInheritConversationAssignee, shouldInheritConversationStage } from "@/lib/crm-contacts";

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
