function readBoardFilter(formData?: FormData) {
  const raw = String(formData?.get("f") ?? "").trim().toLowerCase();
  return raw === "mine" || raw === "overdue" || raw === "today" || raw === "high" ? raw : "";
}

export function clientesRedirect(extra: Record<string, string> = {}, formData?: FormData) {
  const sp = new URLSearchParams(extra);
  const boardF = readBoardFilter(formData);
  if (boardF && !sp.has("f")) sp.set("f", boardF);
  const query = sp.toString();
  return query ? `/panel/clientes?${query}` : "/panel/clientes";
}
