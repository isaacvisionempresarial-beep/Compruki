import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { restoreEnv } from "@/server/openai-client-test-env";

const listMock = vi.fn();

vi.mock("openai", () => ({
  default: class { models = { list: listMock }; constructor(_opts: unknown) {} },
}));

describe("openai-client AG-0 (ok)", () => {
  const [originalKey, originalModel] = [process.env.OPENAI_API_KEY, process.env.OPENAI_MODEL];

  beforeEach(() => {
    listMock.mockReset();
    vi.resetModules();
  });
  afterEach(() => {
    restoreEnv("OPENAI_API_KEY", originalKey);
    restoreEnv("OPENAI_MODEL", originalModel);
  });

  it("marca ok cuando models.list responde", async () => {
    process.env.OPENAI_API_KEY = "sk-test-not-real"; process.env.OPENAI_MODEL = "gpt-4.1-mini";
    listMock.mockResolvedValueOnce({ data: [{ id: "gpt-4.1-mini" }] });
    const { probeOpenAI } = await import("@/server/openai-client");
    const result = await probeOpenAI({ force: true });
    expect(result).toMatchObject({ ok: true, keyConfigured: true, detail: expect.stringContaining("gpt-4.1-mini") });
    expect(listMock).toHaveBeenCalledTimes(1);
  });
});
