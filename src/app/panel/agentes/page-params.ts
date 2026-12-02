export type AgentsPageSearchParams = {
  q?: string; categoria?: string; sku?: string; intent?: string; marginSku?: string; lectura?: string;
  explorado?: string; campanaSku?: string; campana?: string; guia?: string; agente?: string; agenteError?: string;
};
export function parseAgentsPageParams(params: AgentsPageSearchParams) {
  const [selectedSku, campaignSku, marginSku] = [params.sku, params.campanaSku, params.marginSku].map((value) => (value ?? "").trim().toUpperCase());
  const intent = (params.intent ?? "").trim();
  const showReading = params.lectura === "1" || Boolean(marginSku);
  const policyError = params.agenteError?.trim() ? { agentId: (params.agente ?? "").trim() || null, message: params.agenteError.trim() } : null;
  return {
    selectedSku, campaignSku, marginSku, intent, q: params.q ?? "", categoria: params.categoria ?? "", showReading, policyError,
    explorado: params.explorado === "1", guia: params.guia === "1",
  };
}
