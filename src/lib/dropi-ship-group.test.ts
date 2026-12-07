import { describe, expect, it } from "vitest";
import { countDropiShipments, dropiShipGroupKey, listPublicProductsSameDropiShip } from "@/lib/dropi-ship-group";
import type { PublicProduct } from "@/server/catalog-store-read-public-map-types";

const base = {
  id: "1",
  title: "A",
  description: "",
  highlights: "",
  includes: "",
  usage: "",
  answers: "",
  category: "",
  dropiShipGroupLabel: "",
  price: 1000,
  available: true,
  maxOrderQty: 5,
  hasImage: false,
  images: [],
  hasVideo: false,
  variants: [],
  sizeKind: null,
} satisfies Omit<PublicProduct, "sku" | "dropiShipGroupId">;

describe("dropi ship group", () => {
  it("agrupa por mismo código Dropi", () => {
    expect(dropiShipGroupKey({ sku: "A", dropiShipGroupId: "TIENDA-1" })).toBe("dropi:tienda-1");
    expect(countDropiShipments([
      { sku: "A", dropiShipGroupId: "TIENDA-1" },
      { sku: "B", dropiShipGroupId: "TIENDA-1" },
      { sku: "C", dropiShipGroupId: "TIENDA-2" },
    ])).toBe(2);
  });

  it("sin grupo cuenta envío por SKU", () => {
    expect(countDropiShipments([
      { sku: "A", dropiShipGroupId: "" },
      { sku: "B", dropiShipGroupId: "" },
    ])).toBe(2);
  });

  it("sugiere otros disponibles del mismo grupo", () => {
    const current = { ...base, sku: "A", dropiShipGroupId: "G1", title: "Actual" };
    const list = listPublicProductsSameDropiShip(
      [
        current,
        { ...base, sku: "B", dropiShipGroupId: "G1", title: "Hermano", available: true },
        { ...base, sku: "C", dropiShipGroupId: "G1", title: "Agotado", available: false },
        { ...base, sku: "D", dropiShipGroupId: "G2", title: "Otro" },
      ],
      current,
    );
    expect(list.map((item) => item.sku)).toEqual(["B"]);
  });
});
