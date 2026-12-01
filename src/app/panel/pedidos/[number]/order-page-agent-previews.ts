import { getCustomerDraftPreview } from "@/server/agent-customer-draft";
import { getOrderPreparePreview } from "@/server/agent-order-prepare";
import { getOrderReadingPreview } from "@/server/agent-order-reading";
import { getSupportDraftPreview } from "@/server/agent-support-draft";

export function resolveOrderPageAgentPreviews(
  orderNumber: string,
  query: {
    lecturaPedido?: string;
    prepararPedido?: string;
    borradorMensaje?: string;
    borradorPosventa?: string;
    agente?: string;
    agenteError?: string;
  },
) {
  const reading = query.lecturaPedido === "1" ? getOrderReadingPreview(orderNumber) : null;
  const prepare = query.prepararPedido === "1" ? getOrderPreparePreview(orderNumber) : null;
  const customerDraft = query.borradorMensaje === "1" ? getCustomerDraftPreview(orderNumber) : null;
  const supportDraft = query.borradorPosventa === "1" ? getSupportDraftPreview(orderNumber) : null;
  const agent = query.agente?.trim() ?? "";
  const agentError = query.agenteError?.trim() || null;
  const ag06Error = agent === "AG-06" ? agentError : null;
  const prepareFocused = query.prepararPedido === "1" || Boolean(ag06Error && !query.lecturaPedido);

  return {
    reading,
    prepare,
    customerDraft,
    supportDraft,
    agent,
    agentError,
    ag06Error,
    prepareFocused,
  };
}
