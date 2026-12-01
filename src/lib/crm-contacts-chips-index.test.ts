import { describe, expect, it } from "vitest";
import { indexOpenFollowupChipsByPhone } from "@/lib/crm-contacts";
import { chipsIndexFollowups } from "@/lib/crm-contacts-chips-index-fixtures";

describe("indexOpenFollowupChipsByPhone", () => {
  it("indexa por últimos 10 dígitos el seguimiento más urgente", () => {
    const map = indexOpenFollowupChipsByPhone([...chipsIndexFollowups], "2026-11-28");
    expect(Object.keys(map).sort()).toEqual(["3001234567", "3019998877"]);
    expect(map["3001234567"]).toMatchObject({ id: "f2", overdue: true, high: true });
    expect(map["3019998877"]).toMatchObject({ id: "f3", overdue: false });
  });
});
