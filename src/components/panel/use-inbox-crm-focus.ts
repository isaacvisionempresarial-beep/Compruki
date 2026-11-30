"use client";

import { useCallback, useEffect, type Dispatch, type SetStateAction } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";

/** Foco entre seguimientos abiertos del contacto activo. */
export function useInboxCrmFocus({
  contextReady,
  openFollowups,
  activeFollowupId,
  crmFocusId,
  setCrmFocusId,
}: {
  contextReady: boolean;
  openFollowups: PhoneFollowupChip[];
  activeFollowupId: string | undefined;
  crmFocusId: string | null;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
}) {
  useEffect(() => {
    if (!contextReady) return;
    if (openFollowups.length === 0) {
      if (crmFocusId) setCrmFocusId(null);
      return;
    }
    if (!openFollowups.some((item) => item.id === crmFocusId)) {
      setCrmFocusId(openFollowups[0]?.id ?? null);
    }
  }, [contextReady, openFollowups, crmFocusId, setCrmFocusId]);

  const cycleCrmFollowup = useCallback(() => {
    if (openFollowups.length < 2) return;
    const currentIndex = openFollowups.findIndex((item) => item.id === activeFollowupId);
    const next =
      openFollowups[(currentIndex < 0 ? 0 : currentIndex + 1) % openFollowups.length] ?? null;
    if (next) setCrmFocusId(next.id);
  }, [openFollowups, activeFollowupId, setCrmFocusId]);

  return cycleCrmFollowup;
}