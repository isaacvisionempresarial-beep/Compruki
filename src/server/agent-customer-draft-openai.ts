import type { StoreOrder } from "@/lib/store-order";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";
import { runCustomerMessageDraftOpenAI } from "@/server/agent-customer-draft-openai-run";

export {
  parseOpenAICustomerDraft,
  buildCustomerMessageTemplate,
} from "@/server/agent-customer-draft-openai-parse";

export async function generateCustomerMessageDraftWithOpenAI(
  order: StoreOrder,
  template: CustomerMessageDraft,
): Promise<CustomerMessageDraft> {
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) return template;

  try {
    return await runCustomerMessageDraftOpenAI(order, template);
  } catch {
    return template;
  }
}
