import { describe, expect, it } from "vitest";
import { missingCrmPhonesNotInList } from "@/lib/crm-contacts";
import { MISSING_CHIPS } from "@/lib/crm-contacts-build-missing-fixtures";
describe("missingCrmPhonesNotInList", () => {
  it("prioriza vencidos y omite celulares ya presentes", () => {
    expect(missingCrmPhonesNotInList(MISSING_CHIPS, ["573001112233", "3019998877"], 3)).toEqual(["3004445566", "3007778899", "3000000001"]);
  });
});
