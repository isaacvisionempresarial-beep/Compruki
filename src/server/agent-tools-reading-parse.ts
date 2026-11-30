function scrubAnalystText(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Interpreta JSON de OpenAI para la lectura del Analista. */
export function parseOpenAIAnalystReading(raw: string): string[] | null {
  try {
    const data = JSON.parse(raw) as { bullets?: unknown };
    if (!Array.isArray(data.bullets)) return null;
    const bullets = data.bullets
      .map((item) => (typeof item === "string" ? scrubAnalystText(item).slice(0, 220) : ""))
      .filter(Boolean)
      .slice(0, 4);
    return bullets.length >= 1 ? bullets : null;
  } catch {
    return null;
  }
}