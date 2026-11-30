import { probeOpenAI } from "@/server/openai-client";
import type { AgentGatewayStatus, AgentHomeBrief } from "@/server/agent-gateway-types";
import { loadMonthSpend } from "@/server/agent-gateway-spend";

/** Resumen liviano para el panel principal (sin cargar toda la vista de agentes). */
export async function getAgentHomeBrief(): Promise<AgentHomeBrief> {
  const [status, monthSpend] = await Promise.all([getAgentGatewayStatus(), loadMonthSpend()]);
  return {
    openaiConnected: status.openaiConnected,
    periodLabel: monthSpend.periodLabel,
    monthRuns: monthSpend.totalRuns,
    monthCostEstimateCop: monthSpend.totalCostEstimateCop,
  };
}

/** Puerta de agentes AG-0. El checkout no depende de este módulo. */
export async function getAgentGatewayStatus(): Promise<AgentGatewayStatus> {
  const openai = await probeOpenAI();
  const openaiConnected = openai.ok;
  const openaiBit = openaiConnected
    ? "OpenAI respondió a la prueba de conexión."
    : openai.keyConfigured
      ? `OpenAI no confirmó: ${openai.detail}`
      : "OpenAI no está conectado (falta OPENAI_API_KEY).";

  return {
    openaiConnected,
    dropiConnected: false,
    checkoutIndependent: true,
    message: openaiConnected
      ? `Piloto P0-IA: Central, Explorador, Creador, Analista y borradores AG-05 usan OpenAI cuando responde; si no, reglas o plantilla con datos locales. Dropi no está conectado. Pedidos y checkout siguen por su cuenta.`
      : `Piloto P0-IA: Central, Explorador, Creador, Analista y AG-05 operan con datos locales (reglas/plantilla). ${openaiBit} Dropi no está conectado. Pedidos y checkout siguen por su cuenta.`,
  };
}