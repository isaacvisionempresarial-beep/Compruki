"use client";

import { QUICK_REPLY_CATEGORIES } from "@/lib/inbox-quick-replies";
import { type QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";
import { QuickRepliesPanelRowViewActions } from "@/components/panel/quick-replies-panel-row-view-actions";

export function QuickRepliesPanelRowView({
  entry,
  setEditingId,
  saveAction,
  deleteAction,
  saving,
  deleting,
  ready,
}: {
  entry: QuickReplyRow;
  setEditingId: (id: string | null) => void;
  saveAction: (payload: FormData) => void;
  deleteAction: (payload: FormData) => void;
  saving: boolean;
  deleting: boolean;
  ready: boolean;
}) {
  const catLabel =
    QUICK_REPLY_CATEGORIES.find((c) => c.id === entry.category)?.label || entry.category;

  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">
          <span className="text-muted uppercase">{catLabel}</span>
          {!entry.enabled ? (
            <span className="ml-1 rounded-[4px] bg-warning-tint px-1 text-[9px] font-bold text-warning uppercase">
              Pausada
            </span>
          ) : null}
          {" · "}
          {entry.label}
        </p>
        <p className="mt-0.5 line-clamp-2 text-muted">{entry.text}</p>
      </div>
      <QuickRepliesPanelRowViewActions
        entry={entry}
        setEditingId={setEditingId}
        saveAction={saveAction}
        deleteAction={deleteAction}
        saving={saving}
        deleting={deleting}
        ready={ready}
      />
    </div>
  );
}
