"use client";

import { useActionState } from "react";
import { deleteTenantFaqAction, seedDropiFaqAction, toggleTenantFaqAction, upsertTenantFaqAction, type BotPanelState } from "@/server/whatsapp-bot-actions";

const empty: BotPanelState = { error: null, ok: null };

export function useWhatsAppBotPanelFaqActionStates() {
  const [faqState, faqAction, savingFaq] = useActionState(upsertTenantFaqAction, empty);
  const [deleteState, deleteAction, deleting] = useActionState(deleteTenantFaqAction, empty);
  const [toggleState, toggleAction, toggling] = useActionState(toggleTenantFaqAction, empty);
  const [seedState, seedAction, seeding] = useActionState(seedDropiFaqAction, empty);
  return { faqState, faqAction, savingFaq, deleteState, deleteAction, deleting, toggleState, toggleAction, toggling, seedState, seedAction, seeding };
}
