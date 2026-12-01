const field = (formData: FormData, key: string, fallback = "") => String(formData.get(key) || fallback);

export function readFaqEntryInput(formData: FormData, tenantId: string) {
  return {
    id: field(formData, "id").trim() || undefined,
    tenantId, category: field(formData, "category", "general"),
    question: field(formData, "question"), answer: field(formData, "answer"),
    keywords: field(formData, "keywords"), enabled: formData.getAll("enabled").map(String).includes("1"),
    sortOrder: Number(formData.get("sortOrder") || 100),
  };
}
