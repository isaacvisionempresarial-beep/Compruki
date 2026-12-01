import { describe, expect, it } from "vitest";
import { missingCrmPhonesNotInList } from "@/lib/crm-contacts";
import { chip } from "@/lib/crm-contacts-build-missing-fixtures";

describe("missingCrmPhonesNotInList", () => {
  it("prioriza vencidos y omite celulares ya presentes", () => {
    const missing = missingCrmPhonesNotInList(
      {
        "3001112233": chip({ id: "a", dueToday: true, dueAt: "2026-11-29", dueLabel: "hoy" }),
        "3004445566": chip({ id: "b", overdue: true, dueAt: "2026-11-01", dueLabel: "vencido" }),
        "3007778899": chip({ id: "c", high: true, dueAt: "2026-12-01", dueLabel: "12/01" }),
        "3000000001": chip({ id: "d", dueAt: null }),
      },
      ["573001112233", "3019998877"],
      3,
    );
    expect(missing).toEqual(["3004445566", "3007778899", "3000000001"]);
  });
});
