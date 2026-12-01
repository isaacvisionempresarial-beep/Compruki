import type { ProductFacts } from "@/server/agent-content";

const firstLine = (text: string) => text.split(/\n/).map((line) => line.trim()).find(Boolean);

export function campaignHighlight(facts: ProductFacts) {
  return firstLine(facts.highlights) || firstLine(facts.description) || `${facts.title} en ${facts.category || "catálogo"}.`;
}
