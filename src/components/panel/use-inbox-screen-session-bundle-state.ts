"use client";

import { useRef, useState } from "react";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import {
  buildInitialInboxBundle,
  initialInboxCrmFocusId,
} from "@/components/panel/use-inbox-screen-session-bundle-state-derived";
import type { UseInboxScreenSessionBundleStateInput } from "@/components/panel/use-inbox-screen-session-bundle-state-props";

export type { UseInboxScreenSessionBundleStateInput } from "@/components/panel/use-inbox-screen-session-bundle-state-props";

export function useInboxScreenSessionBundleState(input: UseInboxScreenSessionBundleStateInput) {
  // Última acción gana: antes sendState “pegaba” el hilo y no dejaba cambiar de chat.
  const [bundle, setBundle] = useState(() => buildInitialInboxBundle(input));
  const [crmFocusId, setCrmFocusId] = useState<string | null>(() =>
    initialInboxCrmFocusId(input.initialActiveFollowup ?? null, input.initialActiveFollowups ?? []),
  );
  const crmQueueAdvanceRef = useRef<(state: InboxActionState, mode: "resolve" | "triage") => void>(
    () => {},
  );
  const crmTriageAdvanceIntentRef = useRef(false);

  return {
    bundle,
    setBundle,
    crmFocusId,
    setCrmFocusId,
    crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef,
  };
}