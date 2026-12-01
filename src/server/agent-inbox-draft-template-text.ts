export function scrub(text: string) {
  return text.replace(/\bDropi\b/gi, "").replace(/\bOpenAI\b/gi, "").replace(/\s+/g, " ").trim();
}

export function firstNameFrom(contactName: string) {
  const first = contactName.trim().split(/\s+/).filter(Boolean)[0] || "";
  if (!first || /^\d+$/.test(first) || /^57\d+$/.test(first)) return "";
  return first;
}
