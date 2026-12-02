import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

type QueryParams = Record<string, string | undefined>;

export async function requireAgentsAccess() {
  const access = await assertPanelAccess();
  return access && hasPermission(access, "agents_manage") ? access : null;
}

const queryString = (params: QueryParams) =>
  new URLSearchParams(Object.entries(params).flatMap(([key, value]) => (value?.trim() ? [[key, value.trim()]] : []))).toString();
const redirectWith = (path: string, params: QueryParams) => { const query = queryString(params); return query ? `${path}?${query}` : path; };

export function agentesRedirect(params: QueryParams) { return redirectWith("/panel/agentes", params); }

export function agentPanelCountWord(count: number, one: string, many: string) { return `${count} ${count === 1 ? one : many}`; }

export function rentabilidadRedirect(params: QueryParams) { return redirectWith("/panel/rentabilidad", params); }
