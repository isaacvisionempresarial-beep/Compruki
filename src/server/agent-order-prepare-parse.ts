import { scrubPrepareText } from "@/server/agent-order-prepare-local";

/** Interpreta JSON de preparación AG-06. */
export function parseOpenAIOrderPrepare(
  raw: string,
): { checklist: string[]; blockers: string[] } | null {
  try {
    const data = JSON.parse(raw) as { checklist?: unknown; blockers?: unknown };
    const checklist = Array.isArray(data.checklist)
      ? data.checklist
          .map((item) => (typeof item === "string" ? scrubPrepareText(item).slice(0, 220) : ""))
          .filter(Boolean)
          .slice(0, 5)
      : [];
    const blockers = Array.isArray(data.blockers)
      ? data.blockers
          .map((item) => (typeof item === "string" ? scrubPrepareText(item).slice(0, 180) : ""))
          .filter(Boolean)
          .slice(0, 4)
      : [];
    if (checklist.length < 2) return null;
    return { checklist, blockers };
  } catch {
    return null;
  }
}