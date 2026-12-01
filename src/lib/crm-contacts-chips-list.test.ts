import { describe, expect, it } from "vitest";
import { openFollowupChipsForPhone } from "@/lib/crm-contacts";
import { LIST_CHIP_TASKS } from "@/lib/crm-contacts-chips-list-cases";

describe("openFollowupChipsForPhone", () => {
  it("lista todos los abiertos del celular en orden de urgencia", () => {
    const chips = openFollowupChipsForPhone(LIST_CHIP_TASKS, "573001234567", "2026-11-28");
    expect(chips.map((item) => item.id)).toEqual(["f2", "f1"]);
    expect(chips[0]?.openCount).toBe(2);
    expect(chips[1]?.openCount).toBe(2);
  });
});
