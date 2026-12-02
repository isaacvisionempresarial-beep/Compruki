"use client";

import { QuickRepliesPanelNewForm } from "@/components/panel/quick-replies-panel-new-form";
import { QuickRepliesPanelList } from "@/components/panel/quick-replies-panel-list";
import { type QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";
import type { useQuickRepliesPanelState } from "@/components/panel/use-quick-replies-panel-state";

export function QuickRepliesPanelBody({ replies, ready, state: { saveAction, saving, deleteAction, deleting, editingId, setEditingId } }: { replies: QuickReplyRow[]; ready: boolean; state: ReturnType<typeof useQuickRepliesPanelState> }) {
  return (
    <>
      <QuickRepliesPanelNewForm saveAction={saveAction} saving={saving} ready={ready} />
      <QuickRepliesPanelList replies={replies} editingId={editingId} setEditingId={setEditingId} saveAction={saveAction} deleteAction={deleteAction} saving={saving} deleting={deleting} ready={ready} />
    </>
  );
}
