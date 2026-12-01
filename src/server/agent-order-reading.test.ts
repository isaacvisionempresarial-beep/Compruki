import { describe, expect, it } from "vitest";
import { buildOrderCifrasReading } from "@/server/agent-order-reading";
import { orderReadingTestOrder as order } from "@/server/agent-order-reading-test-order";

describe("buildOrderCifrasReading", () => {
  it("arma bullets sin Dropi", () => {
    const reading = buildOrderCifrasReading(order);
    expect(reading.via).toBe("cifras");
    expect(reading.bullets[0]).toContain("PED-1001");
    expect(reading.bullets.join(" ")).not.toMatch(/OpenAI/i);
  });
});
