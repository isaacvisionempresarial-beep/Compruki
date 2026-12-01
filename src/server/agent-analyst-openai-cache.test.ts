import { describe, expect, it } from "vitest";
import {
  clearAnalystReadingCache,
  getAnalystReadingPreview,
  rememberAnalystReading,
} from "@/server/agent-tools";

describe("cache de lectura Analista", () => {
  it("recuerda la lectura openai sin regenerar", () => {
    clearAnalystReadingCache();
    rememberAnalystReading({
      focusSku: "LAM-MES-01",
      bullets: ["ok"],
      via: "openai",
      costEstimateCop: 9,
    });
    expect(getAnalystReadingPreview("LAM-MES-01")?.via).toBe("openai");
    expect(getAnalystReadingPreview("LAM-MES-01")?.costEstimateCop).toBe(9);
    clearAnalystReadingCache();
    expect(getAnalystReadingPreview("LAM-MES-01")).toBeNull();
  });
});
