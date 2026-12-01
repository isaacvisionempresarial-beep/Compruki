import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";

const draftCache = new Map<string, CustomerMessageDraft>();

export function rememberCustomerDraft(draft: CustomerMessageDraft) { draftCache.set(draft.orderNumber.toUpperCase(), draft); }

export function getCustomerDraftPreview(orderNumber: string): CustomerMessageDraft | null {
  return draftCache.get(orderNumber.trim().toUpperCase()) ?? null;
}

/** Solo tests. */
export function clearCustomerDraftCache() { draftCache.clear(); }
