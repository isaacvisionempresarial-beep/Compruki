import { describe, expect, it } from "vitest";
import { buildCustomerMessageTemplate, parseOpenAICustomerDraft } from "@/server/agent-customer-draft";
import { draftTestOrder as order } from "@/server/agent-customer-draft-fixtures";
describe("buildCustomerMessageTemplate", () => {
  it("usa el mensaje de ficha", () => { const draft = buildCustomerMessageTemplate(order); expect(draft.via).toBe("plantilla"); expect(draft.text).toContain("PED-1001"); expect(draft.text.toLowerCase()).toContain("hola"); });
});
describe("parseOpenAICustomerDraft", () => {
  it("limpia Dropi/OpenAI", () => { expect(parseOpenAICustomerDraft(JSON.stringify({ message: "Hola Ana. Tu pedido Dropi va bien OpenAI." }))).toBe("Hola Ana. Tu pedido va bien ."); });
  it("rechaza vacío", () => { expect(parseOpenAICustomerDraft(JSON.stringify({ message: "corto" }))).toBeNull(); });
});
