import { describe, expect, it } from "vitest";
import { answerProductQuestion, productQuestionNeedsHandoff } from "@/lib/product-answers";
import { productAnswersTestBase as base } from "@/lib/product-answers-test-base";

describe("answerProductQuestion", () => {
  it("no ofrece handoff para costo interno", () => {
    const reply = answerProductQuestion(base, "¿Cuál es el margen o utilidad?"); expect(reply).toBe("Eso no está en la ficha pública."); expect(productQuestionNeedsHandoff(reply)).toBe(false);
  });
});
