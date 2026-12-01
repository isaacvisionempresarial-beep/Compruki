"use client";

import { AgentsScreenContent } from "@/components/panel/agents-screen-content";
import type { AgentsScreenProps } from "@/components/panel/agents-screen-types";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";

export function AgentsScreen(props: AgentsScreenProps) {
  usePanelSectionHash(["pendientes-humanos", "publicidad", "saas", "corridas"]);

  return <AgentsScreenContent {...props} />;
}
