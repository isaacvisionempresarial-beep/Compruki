import type { SupportResolutionDraft } from "@/server/agent-support-draft-types";

const draftCache = new Map<string, SupportResolutionDraft>();

export function rememberSupportDraft(draft: SupportResolutionDraft) {
  draftCache.set(draft.orderNumber.toUpperCase(), draft);
}

export function getSupportDraftPreview(orderNumber: string): SupportResolutionDraft | null {
  return draftCache.get(orderNumber.trim().toUpperCase()) ?? null;
}

/** Solo tests. */
export function clearSupportDraftCache() {
  draftCache.clear();
}