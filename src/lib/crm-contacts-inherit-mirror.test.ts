import { describe, expect, it } from "vitest";
import { shouldMirrorFollowupAssigneeToConversation, shouldMirrorFollowupStageToConversation } from "@/lib/crm-contacts";

describe("shouldMirrorFollowup*ToConversation", () => {
  it("no roba chat ajeno ni etapa divergida", () => {
    expect(shouldMirrorFollowupAssigneeToConversation("", "user-a")).toBe(true);
    expect(shouldMirrorFollowupAssigneeToConversation("user-a", "user-a")).toBe(true);
    expect(shouldMirrorFollowupAssigneeToConversation("user-b", "user-a")).toBe(false);
    expect(shouldMirrorFollowupStageToConversation("contactar", "contactar")).toBe(true);
    expect(shouldMirrorFollowupStageToConversation("espera", "contactar")).toBe(false);
  });
});
