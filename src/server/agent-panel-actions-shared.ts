import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export async function requireAgentsAccess() {
  const access = await assertPanelAccess();
  if (!access) return null;
  if (!hasPermission(access, "agents_manage")) return null;
  return access;
}

export function agentesRedirect(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const trimmed = value?.trim();
    if (trimmed) sp.set(key, trimmed);
  }
  const query = sp.toString();
  return query ? `/panel/agentes?${query}` : "/panel/agentes";
}

export function agentPanelCountWord(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`;
}

export function rentabilidadRedirect(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const trimmed = value?.trim();
    if (trimmed) sp.set(key, trimmed);
  }
  const query = sp.toString();
  return query ? `/panel/rentabilidad?${query}` : "/panel/rentabilidad";
}