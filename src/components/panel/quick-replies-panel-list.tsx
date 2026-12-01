"use client";

import { QuickRepliesPanelRow } from "@/components/panel/quick-replies-panel-row";
import type { QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";

type ActionFn = (payload: FormData) => void;

export function QuickRepliesPanelList({
  replies,
  editingId,
  setEditingId,
  saveAction,
  deleteAction,
  saving,
  deleting,
  ready,
}: {
  replies: QuickReplyRow[];
  editingId: string | null;
  setEditingId: (id: string | null) => void;
  saveAction: ActionFn;
  deleteAction: ActionFn;
  saving: boolean;
  deleting: boolean;
  ready: boolean;
}) {
  if (replies.length === 0) {
    return <p className="mt-2 text-[11px] text-muted">Aún no hay respuestas rápidas.</p>;
  }

  return (
    <ul className="mt-2 space-y-1">
      {replies.map((entry) => (
        <QuickRepliesPanelRow
          key={entry.id}
          entry={entry}
          editing={editingId === entry.id}
          setEditingId={setEditingId}
          saveAction={saveAction}
          deleteAction={deleteAction}
          saving={saving}
          deleting={deleting}
          ready={ready}
        />
      ))}
    </ul>
  );
}
