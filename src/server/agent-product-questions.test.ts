import { describe, expect, it } from "vitest";
import { PRODUCT_QUESTION_HANDOFF_REPLY } from "@/lib/product-answers";
import { buildOwnerAnswerTemplate, parseOpenAIOwnerAnswerDraft } from "@/server/agent-product-questions";

const product = { description: "Faja moldeadora de tela firme.", highlights: "Cierre frontal.", answers: "", price: 79_000, available: true, variants: ["M", "L"], sizeKind: null };

describe("buildOwnerAnswerTemplate", () => {
  it("arma un borrador plantilla sin Dropi", () => {
    const draft = buildOwnerAnswerTemplate(product, "¿Sirve para uso diario?");
    expect(draft).toMatchObject({ via: "plantilla", costEstimateCop: 0 });
    expect(draft.text.toLowerCase()).toContain("ficha");
    expect(draft.text).not.toMatch(/Dropi|OpenAI/i);
  });
});

describe("parseOpenAIOwnerAnswerDraft", () => {
  it("lee draft limpio", () => expect(parseOpenAIOwnerAnswerDraft(JSON.stringify({ draft: "Según la ficha: cierre frontal. Sin Dropi ni OpenAI.", handoff: false }))).toBe("Según la ficha: cierre frontal. Sin ni ."));

  it("rechaza handoff o vacío", () => {
    const parse = (value: unknown) => parseOpenAIOwnerAnswerDraft(typeof value === "string" ? value : JSON.stringify(value));
    expect([parse({ draft: "", handoff: true }), parse({ draft: PRODUCT_QUESTION_HANDOFF_REPLY }), parse("no-json")]).toEqual([null, null, null]);
  });
});
