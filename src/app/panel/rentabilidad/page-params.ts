import { bogotaNow } from "@/lib/catalog";

export type ProfitabilitySearchParams = { marginSku?: string; lectura?: string; agente?: string; agenteError?: string };

export function parseProfitabilityParams(params: ProfitabilitySearchParams) {
  const marginSku = (params.marginSku ?? "").trim().toUpperCase();
  return {
    today: bogotaNow().slice(0, 10),
    marginSku,
    showReading: params.lectura === "1" || Boolean(marginSku),
    agentError: params.agenteError?.trim() || null,
  };
}
