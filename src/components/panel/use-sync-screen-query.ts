"use client";

import { usePanelQuery } from "@/components/panel/panel-shell";
import { SYNC_SECTION_IDS } from "@/lib/store-order";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";

export function useSyncScreenQuery() {
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  usePanelSectionHash(SYNC_SECTION_IDS);
  return query;
}
