import { probeOpenAI } from "@/server/openai-client";
import type { AgentGatewayStatus, AgentHomeBrief } from "@/server/agent-gateway-types";
import { loadMonthSpend } from "@/server/agent-gateway-spend";
import { agentGatewayMessage } from "@/server/agent-gateway-status-message";
export async function getAgentHomeBrief(): Promise<AgentHomeBrief> { const [status, monthSpend] = await Promise.all([getAgentGatewayStatus(), loadMonthSpend()]); return { openaiConnected: status.openaiConnected, periodLabel: monthSpend.periodLabel, monthRuns: monthSpend.totalRuns, monthCostEstimateCop: monthSpend.totalCostEstimateCop }; }
export async function getAgentGatewayStatus(): Promise<AgentGatewayStatus> { const openai = await probeOpenAI(); return { openaiConnected: openai.ok, dropiConnected: false, checkoutIndependent: true, message: agentGatewayMessage(openai) }; }
