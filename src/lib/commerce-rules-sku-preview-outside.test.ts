import { describe, expect, it } from "vitest";
import { skuCostPreviewNote } from "@/lib/store-order";
import { expectText } from "@/lib/commerce-rules-expect-text";
import { GUIDE, INSIDE, OUTSIDE_HAS, OUTSIDE_LACKS, OUTSIDE_ROWS, confirmed } from "@/lib/commerce-rules-sku-preview-outside-fixtures";
describe("precio de la ficha", () => {
  it("skuCostPreviewNote fuera del período", () => {
    expect(skuCostPreviewNote([confirmed("P-2070")], "SKU-1", GUIDE, "este período")).not.toContain("Fuera de este período");
    expectText(skuCostPreviewNote([confirmed("P-2070")], "SKU-1", GUIDE, "este período", OUTSIDE_ROWS), OUTSIDE_HAS, OUTSIDE_LACKS);
    expectText(skuCostPreviewNote(INSIDE, "SKU-1", GUIDE, "este período", [confirmed("P-2080")]), ["P-2080"], ["P-2074", "3001234567"]);
    expect(skuCostPreviewNote(INSIDE, "SKU-1", GUIDE)).toBe("");
  });
});
