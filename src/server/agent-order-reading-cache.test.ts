import { describe, expect, it } from "vitest";
import {
  clearOrderReadingCache,
  getOrderReadingPreview,
  rememberOrderReading,
  type OrderReading,
} from "@/server/agent-order-reading";

describe("cache lectura pedido", () => {
  it("recuerda la lectura tras Leer pedido", () => {
    clearOrderReadingCache();
    const reading: OrderReading = {
      orderNumber: "PED-1001",
      bullets: ["ok"],
      via: "openai",
      costEstimateCop: 5,
    };
    rememberOrderReading(reading);
    expect(getOrderReadingPreview("PED-1001")?.via).toBe("openai");
    clearOrderReadingCache();
    expect(getOrderReadingPreview("PED-1001")).toBeNull();
  });
});
