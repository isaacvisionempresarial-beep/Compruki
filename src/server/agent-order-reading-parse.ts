import { scrubOrderReadingText } from "@/server/agent-order-reading-local";

/** Interpreta JSON de lectura AG-06. */
export function parseOpenAIOrderReading(raw: string): string[] | null {
  try {
    const data = JSON.parse(raw) as { bullets?: unknown };
    if (!Array.isArray(data.bullets)) return null;
    const bullets = data.bullets
      .map((item) => (typeof item === "string" ? scrubOrderReadingText(item).slice(0, 220) : ""))
      .filter(Boolean)
      .slice(0, 4);
    return bullets.length >= 1 ? bullets : null;
  } catch {
    return null;
  }
}