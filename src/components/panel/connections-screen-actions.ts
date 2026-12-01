"use client";

import { useActionState } from "react";
import {
  advertisementInitial,
  openaiInitial,
  probeInitial,
} from "@/components/panel/connections-screen-shared";
import { inspectDropiAuthorization, probeOfficialDropi } from "@/server/dropi-read";
import { probeOpenAIAction } from "@/server/openai-actions";

export function useConnectionsScreenActions() {
  const [probe, action, pending] = useActionState(probeOfficialDropi, probeInitial);
  const [advertisement, inspect, inspecting] = useActionState(
    inspectDropiAuthorization,
    advertisementInitial,
  );
  const [openaiProbe, openaiAction, openaiPending] = useActionState(probeOpenAIAction, openaiInitial);
  return {
    probe,
    action,
    pending,
    advertisement,
    inspect,
    inspecting,
    openaiProbe,
    openaiAction,
    openaiPending,
  };
}
