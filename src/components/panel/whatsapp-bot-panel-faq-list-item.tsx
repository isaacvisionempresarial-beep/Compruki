"use client";

import { cx } from "@/lib/cx";
import { WhatsAppBotPanelFaqEditForm } from "@/components/panel/whatsapp-bot-panel-faq-edit-form";
import type { WhatsAppBotPanelFaqListItemProps } from "@/components/panel/whatsapp-bot-panel-faq-list-item-props";
import { WhatsAppBotPanelFaqRow } from "@/components/panel/whatsapp-bot-panel-faq-row";

export function WhatsAppBotPanelFaqListItem({
  entry,
  editing,
  faqReady,
  faqAction,
  savingFaq,
  deleteAction,
  deleting,
  toggleAction,
  toggling,
  setEditingId,
}: WhatsAppBotPanelFaqListItemProps) {
  return (
    <li
      className={cx(
        "rounded-[8px] border px-2 py-1.5 text-[11px]",
        entry.enabled ? "border-line bg-canvas" : "border-line bg-subtle opacity-80",
      )}
    >
      {editing ? (
        <WhatsAppBotPanelFaqEditForm
          entry={entry}
          faqAction={faqAction}
          savingFaq={savingFaq}
          onDone={() => setEditingId(null)}
        />
      ) : (
        <WhatsAppBotPanelFaqRow
          entry={entry}
          faqReady={faqReady}
          deleteAction={deleteAction}
          deleting={deleting}
          toggleAction={toggleAction}
          toggling={toggling}
          onEdit={() => setEditingId(entry.id)}
        />
      )}
    </li>
  );
}