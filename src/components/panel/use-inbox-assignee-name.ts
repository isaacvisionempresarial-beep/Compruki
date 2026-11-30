"use client";

import { useMemo } from "react";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

export function useInboxAssigneeName(assignees: InboxAssignee[]) {
  return useMemo(() => {
    const map = new Map(assignees.map((item) => [item.userId, item.name || item.email]));
    return (userId: string) => (userId ? map.get(userId) || "Asignado" : "Libre");
  }, [assignees]);
}