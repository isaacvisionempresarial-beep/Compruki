"use client";

import { useState } from "react";
import { whatsAppBotPanelFlashError } from "@/components/panel/use-whatsapp-bot-panel-state-derived";
import { useWhatsAppBotPanelActionStates } from "@/components/panel/use-whatsapp-bot-panel-state-actions";

export function useWhatsAppBotPanelState(seedNote: string | null = null) {
  const actions = useWhatsAppBotPanelActionStates();
  const [editingId, setEditingId] = useState<string | null>(null);
  const { flash, error } = whatsAppBotPanelFlashError(
    actions.settingsState,
    actions.faqState,
    actions.deleteState,
    actions.toggleState,
    actions.seedState,
    actions.maintState,
    seedNote,
  );

  return {
    settingsAction: actions.settingsAction,
    savingSettings: actions.savingSettings,
    faqAction: actions.faqAction,
    savingFaq: actions.savingFaq,
    deleteAction: actions.deleteAction,
    deleting: actions.deleting,
    toggleAction: actions.toggleAction,
    toggling: actions.toggling,
    seedAction: actions.seedAction,
    seeding: actions.seeding,
    maintAction: actions.maintAction,
    runningMaint: actions.runningMaint,
    editingId,
    setEditingId,
    flash,
    error,
  };
}