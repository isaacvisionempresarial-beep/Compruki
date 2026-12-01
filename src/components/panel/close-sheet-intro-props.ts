import type { CloseBasis, OrderSpan } from "@/lib/store-order";

export type CloseSheetIntroProps = {
  fieldId: string;
  period: OrderSpan;
  basis: CloseBasis;
  drifted: boolean;
  costDrifted: boolean;
  periodShift: string | null;
};
