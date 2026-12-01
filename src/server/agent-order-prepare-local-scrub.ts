export function scrubPrepareText(text: string) {
  return text
    .replace(/\bDropi\b/gi, "sincronización")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}
