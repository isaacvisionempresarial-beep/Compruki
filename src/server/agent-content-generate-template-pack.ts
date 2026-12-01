import { type DraftPack, type ProductFacts } from "@/server/agent-content-types";
import { buildTemplateDrafts } from "@/server/agent-content-generate-template-pack-drafts";

export function templatePack(facts: ProductFacts): DraftPack {
  return {
    facts,
    drafts: buildTemplateDrafts(facts),
    costEstimateCop: 0,
    via: "plantilla",
  };
}
