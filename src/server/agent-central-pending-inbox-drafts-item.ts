import type { listPendingContentDrafts } from "@/server/agent-content";
import type { previewContentDraftsAgainstCatalog } from "@/server/catalog-store";
import { authorLine, type PendingApproval } from "@/server/agent-central-types";

type Draft = Awaited<ReturnType<typeof listPendingContentDrafts>>[number];
type Comparison = Awaited<ReturnType<typeof previewContentDraftsAgainstCatalog>>[number];

export function pendingDraftApproval(draft: Draft, comparison: Comparison): PendingApproval {
  const changed = comparison.diffs.filter((diff) => diff.changed).length;
  const note = changed > 0 ? ` · ${changed} campo(s) cambian` : " · sin cambios detectados";
  return {
    id: draft.id,
    kind: "borrador" as const,
    label: `${draft.productSku} · ${draft.channel}`,
    detail: `${authorLine(draft.authorName)} ${
      comparison.error || `Al aprobar se escribe en ${comparison.applyTarget}${note}.`
    }`,
    href: `/panel/agentes?sku=${encodeURIComponent(draft.productSku)}`,
    actionable: true,
    preview: {
      title: draft.title || "(sin título)",
      body: draft.body || "(sin cuerpo)",
      cta: draft.cta || "",
      applyTarget: comparison.applyTarget, diffs: comparison.diffs,
      catalogError: comparison.error, fallbackTitle: comparison.fallbackTitle,
    },
  };
}
