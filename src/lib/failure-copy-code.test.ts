import { describe, expect, it } from "vitest";
import { failureBody, safeFailureCode } from "@/lib/failure-copy";

describe("recuperación ante fallas", () => {
  it("conserva solo un código opaco para poder reportarlo", () => {
    expect(failureBody("app", "a1b2c3d4")).toContain("Código a1b2c3d4.");
    expect(safeFailureCode("ok")).toBe("");
    expect(safeFailureCode("codigo con espacios")).toBe("");
  });
});
