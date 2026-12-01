"use client";

import { useActionState } from "react";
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

export function useWhatsAppBotPanelActionStates() {
  const [settingsState, settingsAction, savingSettings] = useActionState(
    updateWhatsAppBotSettingsAction,
    empty,
  );
  const [faqState, faqAction, savingFaq] = useActionState(upsertTenantFaqAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantFaqAction, empty);
  const [toggleState, toggleAction, toggling] = useActionState(toggleTenantFaqAction, empty);
  const [seedState, seedAction, seeding] = useActionState(seedDropiFaqAction, empty);
  const [maintState, maintAction, runningMaint] = useActionState(runBotMaintenanceAction, empty);
  return {
    settingsState,
    settingsAction,
    savingSettings,
    faqState,
    faqAction,
    savingFaq,
    deleteState,
    deleteAction,
    deleting,
    toggleState,
    toggleAction,
    toggling,
    seedState,
    seedAction,
    seeding,
    maintState,
    maintAction,
    runningMaint,
  };
}