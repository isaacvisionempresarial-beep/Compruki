export type AgentPriority = "P0-IA" | "P1" | "P2";

export type AgentRoleDefinition = {
  id: string;
  name: string;
  job: string;
  tools: string[];
  priority: AgentPriority;
};