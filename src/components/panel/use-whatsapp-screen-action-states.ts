"use client";

import { useActionState } from "react";
import { verifyInitial } from "@/components/panel/whatsapp-screen-shared";
import {
  refreshWhatsAppTemplatesAction,
  sendWhatsAppTestAction,
  submitWhatsAppTemplateAction,
  verifyWhatsAppConnectionAction,
} from "@/server/whatsapp-actions";

export function useWhatsAppScreenActionStates() {
  const [verifyState, verifyAction, verifying] = useActionState(
    verifyWhatsAppConnectionAction,
    verifyInitial,
  );
  const [sendState, sendAction, sending] = useActionState(sendWhatsAppTestAction, verifyInitial);
  const [tplState, tplAction, tplBusy] = useActionState(submitWhatsAppTemplateAction, verifyInitial);
  const [listState, listAction, listing] = useActionState(
    refreshWhatsAppTemplatesAction,
    verifyInitial,
  );
  return {
    verifyState,
    verifyAction,
    verifying,
    sendState,
    sendAction,
    sending,
    tplState,
    tplAction,
    tplBusy,
    listState,
    listAction,
    listing,
  };
}