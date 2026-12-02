import { describe, expect, it } from "vitest";
import { recordAttempt } from "@/lib/attempt-budget";
import { fill } from "@/lib/attempt-budget-fixtures";
import { LOOKUP_PHONE_RULE as RULE } from "@/lib/public-limits";
describe("intentos seguidos de la tienda", () => {
  it("deja consultar hasta el cupo y frena el siguiente dentro de la ventana", () => {
    expect(recordAttempt(fill(RULE, 1_000_000, 1), 1_000_000 + RULE.limit, RULE).allowed).toBe(false);
  });
  it("vuelve a permitir cuando los intentos viejos salen de la ventana", () => {
    const start = 5_000_000;
    const later = start + RULE.limit + RULE.windowMs;
    expect(recordAttempt(fill(RULE, start, 1), later, RULE)).toEqual({ allowed: true, stamps: [later] });
  });
});
