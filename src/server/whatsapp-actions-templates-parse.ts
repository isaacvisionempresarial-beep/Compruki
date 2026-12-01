export function parseWhatsAppTemplateForm(formData: FormData) {
  const body = String(formData.get("body") || "");
  const positions = [
    ...new Set([...body.matchAll(/{{(\d+)}}/g)].map((match) => Number(match[1]))),
  ].sort((a, b) => a - b);
  const variables = positions.map((position) => ({
    position,
    example: String(formData.get(`example_${position}`) || "").trim(),
  }));
  const categoryRaw = String(formData.get("category") || "UTILITY").toUpperCase();
  const category = categoryRaw === "MARKETING" ? ("MARKETING" as const) : ("UTILITY" as const);
  return {
    name: String(formData.get("name") || ""),
    category,
    language: String(formData.get("language") || "es"),
    body,
    variables,
  };
}