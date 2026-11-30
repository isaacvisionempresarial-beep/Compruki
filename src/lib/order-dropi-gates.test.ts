import { describe, expect, it } from "vitest";
import {
  awaitsDropiNumber,
  normalizeProviderRef,
  prepareDropiError,
  readyToPrepare,
} from "@/lib/order-dropi-gates";

describe("order-dropi-gates", () => {
  it("normaliza el número del proveedor", () => {
    expect(normalizeProviderRef("  DP-10  ")).toBe("DP-10");
  });

  it("exige número antes de preparar", () => {
    expect(awaitsDropiNumber({ status: "confirmado", providerRef: "" })).toBe(true);
    expect(prepareDropiError({ status: "confirmado" })).toMatch(/pausa/i);
    expect(readyToPrepare({ status: "confirmado", providerRef: "DP-1" })).toBe(true);
  });
});
