export function readQuickReplyForm(formData: FormData, tenantId: string) {
  return {
    id: String(formData.get("id") || "").trim() || undefined, tenantId,
    category: String(formData.get("category") || "general"), label: String(formData.get("label") || ""),
    body: String(formData.get("body") || ""), enabled: formData.getAll("enabled").map(String).includes("1"),
    sortOrder: Number(formData.get("sortOrder") || 100),
  };
}
