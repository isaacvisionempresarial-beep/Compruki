export type AgentsPageSearchParams = {
  q?: string;
  categoria?: string;
  sku?: string;
  intent?: string;
  marginSku?: string;
  lectura?: string;
  explorado?: string;
  campanaSku?: string;
  campana?: string;
  guia?: string;
  agente?: string;
  agenteError?: string;
};

export function parseAgentsPageParams(params: AgentsPageSearchParams) {
  const selectedSku = (params.sku ?? "").trim().toUpperCase();
  const campaignSku = (params.campanaSku ?? "").trim().toUpperCase();
  const marginSku = (params.marginSku ?? "").trim().toUpperCase();
  const intent = (params.intent ?? "").trim();
  const q = params.q ?? "";
  const categoria = params.categoria ?? "";
  const showReading = params.lectura === "1" || Boolean(marginSku);
  const policyError =
    params.agenteError?.trim()
      ? { agentId: (params.agente ?? "").trim() || null, message: params.agenteError.trim() }
      : null;

  return {
    selectedSku,
    campaignSku,
    marginSku,
    intent,
    q,
    categoria,
    showReading,
    policyError,
    explorado: params.explorado === "1",
    guia: params.guia === "1",
  };
}
