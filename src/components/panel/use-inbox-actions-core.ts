"use client";

import { useInboxActionsCoreCompose } from "@/components/panel/use-inbox-actions-core-compose";
import { useInboxActionsCoreStates } from "@/components/panel/use-inbox-actions-core-states";

export function useInboxActionsCore() {
  const states = useInboxActionsCoreStates();
  const compose = useInboxActionsCoreCompose();

  return {
    ...states,
    ...compose,
  };
}