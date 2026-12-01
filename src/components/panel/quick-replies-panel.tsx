"use client";

import { useActionState, useState } from "react";
import {
  deleteTenantQuickReplyAction,
  upsertTenantQuickReplyAction,
  type BotPanelState,
} from "@/server/whatsapp-bot-actions";
import { QuickRepliesPanelNewForm } from "@/components/panel/quick-replies-panel-new-form";
import { QuickRepliesPanelList } from "@/components/panel/quick-replies-panel-list";
import { QuickRepliesPanelHeader, card } from "@/components/panel/quick-replies-panel-header";
import { type QuickReplyRow } from "@/components/panel/quick-replies-panel-shared";

const empty: BotPanelState = { error: null, ok: null };

export function QuickRepliesPanel({
  replies,
  ready,
}: {
  replies: QuickReplyRow[];
  ready: boolean;
}) {
  const [saveState, saveAction, saving] = useActionState(upsertTenantQuickReplyAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantQuickReplyAction, empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const flash = saveState.ok || deleteState.ok;
  const error = saveState.error || deleteState.error;

  return (
    <section className={card} aria-labelledby="quick-replies">
      <QuickRepliesPanelHeader replyCount={replies.length} ready={ready} error={error} flash={flash} />
      <QuickRepliesPanelNewForm saveAction={saveAction} saving={saving} ready={ready} />
      <QuickRepliesPanelList
        replies={replies}
        editingId={editingId}
        setEditingId={setEditingId}
        saveAction={saveAction}
        deleteAction={deleteAction}
        saving={saving}
        deleting={deleting}
        ready={ready}
      />
    </section>
  );
}
