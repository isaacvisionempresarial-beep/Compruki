import { describe, expect, it } from "vitest";

const [WINDOW_MS, URGENT_LEFT_MS] = [24 * 60 * 60 * 1000, 2 * 60 * 60 * 1000];

/** Rangos ISO que usa countInboxOpsPressure para filtros exactos en DB. */
export function inboxWindowBounds(now: number) {
  return { windowClosedAt: new Date(now - WINDOW_MS).toISOString(), urgentBefore: new Date(now - (WINDOW_MS - URGENT_LEFT_MS)).toISOString() };
}

function inUrgentRange(lastMessageAt: string, now: number) {
  const { windowClosedAt, urgentBefore } = inboxWindowBounds(now);
  return lastMessageAt > windowClosedAt && lastMessageAt < urgentBefore;
}

function needsTemplate(lastMessageAt: string | null, now: number) {
  return !lastMessageAt || lastMessageAt <= inboxWindowBounds(now).windowClosedAt;
}

const flagsAt = (offsetMs: number, now: number) => {
  const iso = new Date(now + offsetMs).toISOString();
  return [inUrgentRange(iso, now), needsTemplate(iso, now)];
};

describe("inboxWindowBounds", () => {
  const now = Date.parse("2026-11-29T18:00:00.000Z");

  it("marca urgente cuando quedan menos de 2 h", () => expect(flagsAt(-WINDOW_MS + 90 * 60_000, now)).toEqual([true, false]));

  it("marca plantilla cuando la ventana ya cerró", () => expect(flagsAt(-WINDOW_MS - 60_000, now)).toEqual([false, true]));

  it("marca plantilla si no hay last_message_at", () => expect(needsTemplate(null, now)).toBe(true));

  it("no marca urgente con ventana holgada", () => expect(flagsAt(-60 * 60_000, now)).toEqual([false, false]));

  it("expone bounds alineados con list/count de presión", () => {
    const { windowClosedAt, urgentBefore } = inboxWindowBounds(now);
    expect(Date.parse(urgentBefore) - Date.parse(windowClosedAt)).toBe(URGENT_LEFT_MS);
  });
});
