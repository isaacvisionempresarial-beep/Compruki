import { PRODUCT_QUESTION_HANDOFF_REPLY } from "@/lib/product-answers";

export function scrubDraft(text: string) {
  return text.replace(/\bDropi\b/gi, "").replace(/\bOpenAI\b/gi, "").replace(/\s+/g, " ").trim();
}

/** Interpreta JSON de borrador AG-05. */
export function parseOpenAIOwnerAnswerDraft(raw: string): string | null {
  try {
    const data = JSON.parse(raw) as { draft?: unknown; handoff?: unknown };
    if (data.handoff === true) return null;
    const draft = typeof data.draft === "string" ? scrubDraft(data.draft).slice(0, 400) : "";
    return draft.length < 12 || draft === PRODUCT_QUESTION_HANDOFF_REPLY ? null : draft;
  } catch { return null; }
}
