import type { StoreOrder } from "@/lib/store-order";
import type { SupportResolutionDraft } from "@/server/agent-support-draft-types";
import { supportDraftBullets } from "@/server/agent-support-draft-template-bullets";
import { supportCustomerNote } from "@/server/agent-support-draft-template-note";
export { parseOpenAISupportDraft } from "@/server/agent-support-draft-parse";
/** Plantilla local para el dueño. */
export function buildSupportDraftTemplate(order: StoreOrder): SupportResolutionDraft {
  return { orderNumber: order.number, bullets: supportDraftBullets(order), customerNote: supportCustomerNote(order).slice(0, 400), via: "plantilla", costEstimateCop: 0 };
}
