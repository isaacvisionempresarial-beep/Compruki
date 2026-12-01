import type { StoredSkuLine } from "@/lib/store-order";

export type FichaDriftNoticeProps = {
  lines: StoredSkuLine[];
  amounts: { price: number | null; cost: number | null; shipping: number | null; commissions: number | null };
};