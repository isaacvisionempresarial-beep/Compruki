import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const listMock = vi.fn();

vi.mock("openai", () => ({
  default: class {
    models = { list: listMock };
    constructor(_opts: unknown) {}
  },
}));

describe("openai-client safe error", () => {
  const originalKey = process.env.OPENAI_API_KEY;

  beforeEach(() => {
    listMock.mockReset();
    delete process.env.OPENAI_API_KEY;
    vi.resetModules();
  });

  afterEach(() => {
    if (originalKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = originalKey;
  });

  it("no filtra la clave en errores de autenticación", async () => {
    process.env.OPENAI_API_KEY = "sk-secret-should-not-leak";
    listMock.mockRejectedValueOnce(new Error("Incorrect API key provided: sk-secret-should-not-leak"));
    const { probeOpenAI, safeOpenAIError } = await import("@/server/openai-client");
    const result = await probeOpenAI({ force: true });
    expect(result.ok).toBe(false);
    expect(result.detail).not.toContain("sk-secret-should-not-leak");
    expect(safeOpenAIError(new Error("Incorrect API key provided: sk-secret-should-not-leak"))).not.toContain(
      "sk-secret",
    );
  });
});
