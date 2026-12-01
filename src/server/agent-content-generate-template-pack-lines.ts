import type { ProductFacts } from "@/server/agent-content-types";
import { firstNonEmptyLine } from "@/server/agent-content-facts";

export function templateVariantLine(facts: ProductFacts): string {
  return facts.variants.length > 0
    ? `Opciones: ${facts.variants.slice(0, 6).join(", ")}${facts.variants.length > 6 ? "…" : ""}.`
    : "Sin variantes registradas.";
}

export function templateHighlightLine(facts: ProductFacts): string {
  return (
    firstNonEmptyLine(facts.highlights) || firstNonEmptyLine(facts.description) || "Revisa la ficha antes de publicar."
  );
}
