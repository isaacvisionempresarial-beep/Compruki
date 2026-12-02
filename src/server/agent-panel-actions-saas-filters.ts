export type SaasGuideFilters = { q: string; categoria: string; sku: string; campanaSku: string }; export function readSaasGuideFilters(formData: FormData): SaasGuideFilters {
  const [q, categoria, sku, campanaSku] = ["q", "categoria", "sku", "campanaSku"].map((key) => String(formData.get(key) ?? "").trim()) as [string, string, string, string];
  return { q, categoria, sku, campanaSku };
}
