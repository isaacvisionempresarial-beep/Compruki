"use client";

import { fichaDrift, fichaDriftNote } from "@/lib/store-order";
import { FichaDriftLinks } from "@/components/panel/catalog-sku-cost-drift-links";
import type { FichaDriftNoticeProps } from "@/components/panel/catalog-sku-cost-drift-props";

export { driftLinkTitle } from "@/components/panel/catalog-sku-cost-drift-derived";

export function FichaDriftNotice({ lines, amounts }: FichaDriftNoticeProps) {
  const drift = fichaDrift(lines, amounts);
  const note = fichaDriftNote(drift, amounts.price);
  if (!note) return null;
  return (
    <div className="mt-2 text-sm leading-5 text-warning"><p>{note}</p><FichaDriftLinks drift={drift} /></div>
  );
}
