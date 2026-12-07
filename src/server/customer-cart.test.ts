import { describe, expect, it } from "vitest";
import { mergeCartLines } from "@/server/customer-cart";

describe("mergeCartLines", () => {
  it("el local pisa la misma línea y no suma en cada sync", () => {
    const merged = mergeCartLines(
      [
        { sku: "A", quantity: 2, variant: "L" },
        { sku: "B", quantity: 1, variant: "" },
      ],
      [{ sku: "A", quantity: 2, variant: "L" }],
    );
    expect(merged).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ sku: "A", quantity: 2, variant: "L" }),
        expect.objectContaining({ sku: "B", quantity: 1, variant: "" }),
      ]),
    );
    expect(merged.find((line) => line.sku === "A")?.quantity).toBe(2);
  });

  it("conserva líneas solo del servidor y aplica cantidad local", () => {
    const merged = mergeCartLines(
      [
        { sku: "A", quantity: 3, variant: "L" },
        { sku: "B", quantity: 1, variant: "" },
      ],
      [{ sku: "A", quantity: 1, variant: "L" }],
    );
    expect(merged).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ sku: "A", quantity: 1, variant: "L" }),
        expect.objectContaining({ sku: "B", quantity: 1, variant: "" }),
      ]),
    );
  });

  it("respeta tope 5", () => {
    const merged = mergeCartLines([], [{ sku: "A", quantity: 9, variant: "" }]);
    expect(merged).toEqual([expect.objectContaining({ sku: "A", quantity: 5 })]);
  });
});
