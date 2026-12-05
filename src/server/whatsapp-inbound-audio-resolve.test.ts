import { describe, expect, it, vi } from "vitest";
const updateEq = vi.fn();
const maybeSingle = vi.fn(async () => ({ data: { conversation_id: "c1" } }));
vi.mock("@/lib/supabase/admin", () => ({
  createAdminSupabase: () => ({
    from: () => ({
      update: () => ({
        eq: (...args: unknown[]) => {
          updateEq(...args);
          return {
            eq: () => ({
              select: () => ({ maybeSingle }),
            }),
          };
        },
      }),
    }),
  }),
}));
vi.mock("@/server/openai-client", () => ({
  transcribeAudio: vi.fn(async () => ({ ok: true, text: "hola mundo" })),
}));
vi.mock("@/server/whatsapp-inbox-media", () => ({
  prefetchInboxMediaFromMeta: vi.fn(async () => undefined),
  loadCachedInboxMedia: vi.fn(async () => ({ bytes: new ArrayBuffer(100), mimeType: "audio/ogg" })),
}));
describe("resolveInboundAudioBody", () => {
  it("deja pasar texto normal", async () => {
    const { resolveInboundAudioBody } = await import("@/server/whatsapp-inbound-audio-resolve");
    await expect(resolveInboundAudioBody({ tenantId: "t", rowId: "m", mediaId: "x", body: "Hola" })).resolves.toBe("Hola");
  });
  it("devuelve solo el transcript al bot", async () => {
    const { resolveInboundAudioBody } = await import("@/server/whatsapp-inbound-audio-resolve");
    await expect(resolveInboundAudioBody({ tenantId: "t", rowId: "m", mediaId: "x", body: "Nota de voz" })).resolves.toBe("hola mundo");
  });
});