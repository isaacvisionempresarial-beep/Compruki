import { describe, expect, it } from "vitest";
import { recordAttempt } from "@/lib/attempt-budget";
import { fill } from "@/lib/attempt-budget-fixtures";
import { CHECKOUT_CREATE_RULE, LOOKUP_PHONE_RULE } from "@/lib/public-limits";

describe("intentos seguidos de la tienda", () => {
  it("cuenta aparte la creación de pedidos y no arrastra intentos de otra regla", () => {
    const start = 9_000_000;
    const stamps = fill(CHECKOUT_CREATE_RULE, start, 1000);
    expect(recordAttempt(stamps, start + 60_000, CHECKOUT_CREATE_RULE).allowed).toBe(false);
    expect(recordAttempt([], start, LOOKUP_PHONE_RULE).allowed).toBe(true);
  });
});
