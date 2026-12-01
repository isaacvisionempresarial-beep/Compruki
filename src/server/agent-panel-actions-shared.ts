import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export async function requireAgentsAccess() {
  const access = await assertPanelAccess();
  if (!access) return null;
  if (!hasPermission(access, "agents_manage")) return null;
  return access;
}

const queryString = (params: Record<string, string | undefined>) =>
  new URLSearchParams(Object.entries(params).flatMap(([key, value]) => (value?.trim() ? [[key, value.trim()]] : []))).toString();

export function agentesRedirect(params: Record<string, string | undefined>) {
  const query = queryString(params);
  return query ? `/panel/agentes?${query}` : "/panel/agentes";
}

export function agentPanelCountWord(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`;
}

export function rentabilidadRedirect(params: Record<string, string | undefined>) {
  const query = queryString(params);
  return query ? `/panel/rentabilidad?${query}` : "/panel/rentabilidad";
}
