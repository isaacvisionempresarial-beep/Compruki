"use client";

import { cx } from "@/lib/cx";
import type { TenantFaqEntry } from "@/server/tenant-faq";
import { WhatsAppBotPanelFaqEditForm } from "@/components/panel/whatsapp-bot-panel-faq-edit-form";
import { WhatsAppBotPanelFaqRow } from "@/components/panel/whatsapp-bot-panel-faq-row";

export function WhatsAppBotPanelFaqList({
  faq,
  faqReady,
  faqAction,
  savingFaq,
  deleteAction,
  deleting,
  toggleAction,
  toggling,
  editingId,
  setEditingId,
}: {
  faq: TenantFaqEntry[];
  faqReady: boolean;
  faqAction: (payload: FormData) => void;
  savingFaq: boolean;
  deleteAction: (payload: FormData) => void;
  deleting: boolean;
  toggleAction: (payload: FormData) => void;
  toggling: boolean;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
}) {
  if (faq.length === 0) {
    return <p className="mt-2 text-[11px] text-muted">Aún no hay entradas FAQ.</p>;
  }

  return (
    <ul className="mt-2 space-y-1">
      {faq.map((entry) => {
        const editing = editingId === entry.id;
        return (
          <li
            key={entry.id}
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
      })}
    </ul>
  );
}