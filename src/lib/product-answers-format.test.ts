import { describe, expect, it } from "vitest";
import { formatAnswersForDisplay } from "@/lib/product-answers";
import { formatCases } from "@/lib/product-answers-format.cases";

describe("formatAnswersForDisplay", () => {
  it.each(formatCases)("$name", ({ input, expected }) => {
    expect(formatAnswersForDisplay(input)).toEqual(expected);
  });
});
