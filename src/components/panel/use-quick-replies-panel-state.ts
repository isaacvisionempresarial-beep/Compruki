"use client";

import { useActionState, useState } from "react";
import { deleteTenantQuickReplyAction, upsertTenantQuickReplyAction, type BotPanelState } from "@/server/whatsapp-bot-actions";

const empty: BotPanelState = { error: null, ok: null };

export function useQuickRepliesPanelState() {
  const [saveState, saveAction, saving] = useActionState(upsertTenantQuickReplyAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantQuickReplyAction, empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  return { saveAction, saving, deleteAction, deleting, editingId, setEditingId, flash: saveState.ok || deleteState.ok, error: saveState.error || deleteState.error };
}
