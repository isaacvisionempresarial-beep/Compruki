"use client";

import { useQuickRepliesPanelState } from "@/components/panel/use-quick-replies-panel-state";
import { QuickRepliesPanelNewForm } from "@/components/panel/quick-replies-panel-new-form";
import { QuickRepliesPanelList } from "@/components/panel/quick-replies-panel-list";
import { QuickRepliesPanelHeader, card } from "@/components/panel/quick-replies-panel-header";
import { type QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";

export function QuickRepliesPanel({ replies, ready }: { replies: QuickReplyRow[]; ready: boolean }) {
  const { saveAction, saving, deleteAction, deleting, editingId, setEditingId, flash, error } = useQuickRepliesPanelState();
  return (
    <section className={card} aria-labelledby="quick-replies">
      <QuickRepliesPanelHeader replyCount={replies.length} ready={ready} error={error} flash={flash} />
      <QuickRepliesPanelNewForm saveAction={saveAction} saving={saving} ready={ready} />
      <QuickRepliesPanelList replies={replies} editingId={editingId} setEditingId={setEditingId} saveAction={saveAction} deleteAction={deleteAction} saving={saving} deleting={deleting} ready={ready} />
    </section>
  );
}
