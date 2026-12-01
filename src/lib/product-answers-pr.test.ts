import { describe, expect, it } from "vitest";
import { answerProductQuestion, PRODUCT_QUESTION_HANDOFF_REPLY, productQuestionNeedsHandoff } from "@/lib/product-answers";
import { productAnswersTestBase as base } from "@/lib/product-answers-test-base";

describe("answerProductQuestion con P/R anotado", () => {
  it("usa la respuesta humana P/R anotada en la ficha", () => {
    const product = { ...base, answers: `${base.answers}\nP: ¿Sirve para acuario marino tropical?\nR: No. Es solo decorativa de mesa.` };
    const reply = answerProductQuestion(product, "sirve para acuario marino tropical");
    expect(reply).toBe("No. Es solo decorativa de mesa.");
    expect(productQuestionNeedsHandoff(reply)).toBe(false);
  });

  it("sigue con handoff si el P/R no coincide", () => {
    const product = { ...base, answers: `${base.answers}\nP: ¿Incluye bombillo?\nR: No incluye bombillo.` };
    const reply = answerProductQuestion(product, "¿Sirve para acuario marino tropical?");
    expect(reply).toBe(PRODUCT_QUESTION_HANDOFF_REPLY);
  });
});
