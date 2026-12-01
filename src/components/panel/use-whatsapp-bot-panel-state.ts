"use client";

import { useActionState, useState } from "react";
import { whatsAppBotPanelFlashError } from "@/components/panel/use-whatsapp-bot-panel-state-derived";
import {
  deleteTenantFaqAction,
  runBotMaintenanceAction,
  seedDropiFaqAction,
  toggleTenantFaqAction,
  updateWhatsAppBotSettingsAction,
  upsertTenantFaqAction,
  type BotPanelState,
} from "@/server/whatsapp-bot-actions";

const empty: BotPanelState = { error: null, ok: null };

export function useWhatsAppBotPanelState(seedNote: string | null = null) {
  const [settingsState, settingsAction, savingSettings] = useActionState(
    updateWhatsAppBotSettingsAction,
    empty,
  );
  const [faqState, faqAction, savingFaq] = useActionState(upsertTenantFaqAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantFaqAction, empty);
  const [toggleState, toggleAction, toggling] = useActionState(toggleTenantFaqAction, empty);
  const [seedState, seedAction, seeding] = useActionState(seedDropiFaqAction, empty);
  const [maintState, maintAction, runningMaint] = useActionState(runBotMaintenanceAction, empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { flash, error } = whatsAppBotPanelFlashError(
    settingsState,
    faqState,
    deleteState,
    toggleState,
    seedState,
    maintState,
    seedNote,
  );

  return {
    settingsAction,
    savingSettings,
    faqAction,
    savingFaq,
    deleteAction,
    deleting,
    toggleAction,
    toggling,
    seedAction,
    seeding,
    maintAction,
    runningMaint,
    editingId,
    setEditingId,
    flash,
    error,
  };
}