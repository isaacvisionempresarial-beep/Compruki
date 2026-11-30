import { describe, expect, it } from "vitest";
import { pickNavInboxAttention } from "@/server/ops-snapshot";

describe("pickNavInboxAttention", () => {
  it("prioriza sin leer sobre por responder", () => {
    expect(
      pickNavInboxAttention({ unread: 3, awaitingReply: 9, overdueFollowups: 2 }, true),
    ).toEqual({ badge: 3, href: "/panel/inbox?f=unread" });
  });

  it("usa por responder si no hay sin leer", () => {
    expect(
      pickNavInboxAttention({ unread: 0, awaitingReply: 5, overdueFollowups: 2 }, true),
    ).toEqual({ badge: 5, href: "/panel/inbox?f=awaiting" });
  });

  it("cae a CRM vencidos si WA está quieto", () => {
    expect(
      pickNavInboxAttention({ unread: 0, awaitingReply: 0, overdueFollowups: 4 }, true),
    ).toEqual({ badge: 4, href: "/panel/inbox?f=overdue" });
  });

  it("sin permiso WA apunta a WhatsApp y sin badge", () => {
    expect(
      pickNavInboxAttention({ unread: 3, awaitingReply: 9, overdueFollowups: 2 }, false),
    ).toEqual({ badge: 0, href: "/panel/whatsapp" });
  });
});
