import type { AgentPolicy } from "@/server/agent-policy-types";
import { agentPolicyVerifyError } from "@/server/agent-policy-evaluate-checks";
import { runEvaluateAgentPolicy } from "@/server/agent-policy-evaluate-run";
export async function evaluateAgentPolicy(agentId: string): Promise<AgentPolicy> { try { return await runEvaluateAgentPolicy(agentId); } catch { return agentPolicyVerifyError(agentId, "config"); } }
