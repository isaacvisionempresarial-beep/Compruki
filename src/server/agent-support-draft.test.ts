import { describe, expect, it } from "vitest";
import { buildSupportDraftTemplate } from "@/server/agent-support-draft";
import { supportDraftTestOrder as order } from "@/server/agent-support-draft-test-order";

describe("buildSupportDraftTemplate", () => {
  it("incluye motivo y aviso", () => {
    const draft = buildSupportDraftTemplate(order);
    expect(draft.via).toBe("plantilla");
    expect(draft.bullets[0]).toContain("PED-1001");
    expect(draft.customerNote.toLowerCase()).toContain("hola");
  });
});
