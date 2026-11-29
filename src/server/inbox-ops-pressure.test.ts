import { describe, expect, it } from "vitest";

const WINDOW_MS = 24 * 60 * 60 * 1000;
const URGENT_LEFT_MS = 2 * 60 * 60 * 1000;

/** Mismo criterio que countInboxOpsPressure sobre un sample de last_message_at. */
function classifyAwaitingWindows(lastMessageAts: string[], now: number) {
  let urgentWindow = 0;
  let needsTemplate = 0;
  for (const raw of lastMessageAts) {
    if (!raw) {
      needsTemplate += 1;
      continue;
    }
    const at = new Date(raw).getTime();
    if (!Number.isFinite(at)) {
      needsTemplate += 1;
      continue;
    }
    const left = at + WINDOW_MS - now;
    if (left <= 0) needsTemplate += 1;
    else if (left < URGENT_LEFT_MS) urgentWindow += 1;
  }
  return { urgentWindow, needsTemplate };
}

describe("classifyAwaitingWindows", () => {
  const now = Date.parse("2026-11-29T18:00:00.000Z");

  it("cuenta plantilla cuando la ventana ya cerró", () => {
    const closed = new Date(now - WINDOW_MS - 60_000).toISOString();
    expect(classifyAwaitingWindows([closed], now)).toEqual({
      urgentWindow: 0,
      needsTemplate: 1,
    });
  });

  it("cuenta urgente cuando quedan menos de 2 h", () => {
    const soon = new Date(now - WINDOW_MS + 90 * 60_000).toISOString();
    expect(classifyAwaitingWindows([soon], now)).toEqual({
      urgentWindow: 1,
      needsTemplate: 0,
    });
  });

  it("escala si el total awaiting supera el sample", () => {
    const closed = new Date(now - WINDOW_MS - 60_000).toISOString();
    const sample = classifyAwaitingWindows([closed, closed], now);
    const awaitingReply = 10;
    const sampled = 2;
    const scale = awaitingReply / sampled;
    expect(Math.round(sample.needsTemplate * scale)).toBe(10);
  });
});
