"use client";

import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { useOrderSupportDraftCopy } from "@/components/panel/use-order-support-draft-copy";
import { OrderSupportDraftBodyActions } from "@/components/panel/order-support-draft-body-actions";
import { OrderSupportDraftBodySections } from "@/components/panel/order-support-draft-body-sections";

export function OrderSupportDraftBody({ draft, phone }: { draft: SupportResolutionDraft; phone: string }) {
  const { copied, waHref, onCopyNote } = useOrderSupportDraftCopy(draft, phone);
  return (
    <div className="mt-2 space-y-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <OrderSupportDraftBodySections draft={draft} />
      <OrderSupportDraftBodyActions copied={copied} waHref={waHref} onCopyNote={onCopyNote} />
    </div>
  );
}
