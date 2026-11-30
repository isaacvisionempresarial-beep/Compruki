import { describe, expect, it } from "vitest";

const WINDOW_MS = 24 * 60 * 60 * 1000;
const URGENT_LEFT_MS = 2 * 60 * 60 * 1000;

/** Rangos ISO que usa countInboxOpsPressure para filtros exactos en DB. */
export function inboxWindowBounds(now: number) {
  return {
    windowClosedAt: new Date(now - WINDOW_MS).toISOString(),
    urgentBefore: new Date(now - (WINDOW_MS - URGENT_LEFT_MS)).toISOString(),
  };
}

function inUrgentRange(lastMessageAt: string, now: number) {
  const { windowClosedAt, urgentBefore } = inboxWindowBounds(now);
  return lastMessageAt > windowClosedAt && lastMessageAt < urgentBefore;
}

function needsTemplate(lastMessageAt: string | null, now: number) {
  if (!lastMessageAt) return true;
  return lastMessageAt <= inboxWindowBounds(now).windowClosedAt;
}

describe("inboxWindowBounds", () => {
  const now = Date.parse("2026-11-29T18:00:00.000Z");

  it("marca urgente cuando quedan menos de 2 h", () => {
    const soon = new Date(now - WINDOW_MS + 90 * 60_000).toISOString();
    expect(inUrgentRange(soon, now)).toBe(true);
    expect(needsTemplate(soon, now)).toBe(false);
  });

  it("marca plantilla cuando la ventana ya cerró", () => {
    const closed = new Date(now - WINDOW_MS - 60_000).toISOString();
    expect(inUrgentRange(closed, now)).toBe(false);
    expect(needsTemplate(closed, now)).toBe(true);
  });

  it("marca plantilla si no hay last_message_at", () => {
    expect(needsTemplate(null, now)).toBe(true);
  });

  it("no marca urgente con ventana holgada", () => {
    const fresh = new Date(now - 60 * 60_000).toISOString();
    expect(inUrgentRange(fresh, now)).toBe(false);
    expect(needsTemplate(fresh, now)).toBe(false);
  });

  it("expone bounds alineados con list/count de presión", () => {
    const { windowClosedAt, urgentBefore } = inboxWindowBounds(now);
    expect(Date.parse(urgentBefore) - Date.parse(windowClosedAt)).toBe(URGENT_LEFT_MS);
  });
});
