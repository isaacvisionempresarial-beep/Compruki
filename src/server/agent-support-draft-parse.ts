function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Interpreta JSON de borrador AG-09. */
export function parseOpenAISupportDraft(raw: string): { bullets: string[]; customerNote: string } | null {
  try {
    const data = JSON.parse(raw) as { bullets?: unknown; customerNote?: unknown };
    const bullets = Array.isArray(data.bullets)
      ? data.bullets
          .map((item) => (typeof item === "string" ? scrub(item).slice(0, 220) : ""))
          .filter(Boolean)
          .slice(0, 4)
      : [];
    const customerNote =
      typeof data.customerNote === "string" ? scrub(data.customerNote).slice(0, 400) : "";
    if (bullets.length === 0 && customerNote.length < 12) return null;
    return {
      bullets: bullets.length > 0 ? bullets : ["Revisar el caso con los datos del pedido antes de cerrarlo."],
      customerNote:
        customerNote.length >= 12
          ? customerNote
          : "Estamos revisando tu pedido. Te avisamos cuando quede resuelto. Nadie cobra en la tienda web.",
    };
  } catch {
    return null;
  }
}
