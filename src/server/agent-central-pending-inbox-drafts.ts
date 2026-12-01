import { listPendingContentDrafts } from "@/server/agent-content";
import { previewContentDraftsAgainstCatalog } from "@/server/catalog-store";
import { authorLine, type PendingApproval } from "@/server/agent-central-types";

export async function listPendingDraftApprovals(): Promise<PendingApproval[]> {
  const drafts = await listPendingContentDrafts(8);
  const comparisons = await previewContentDraftsAgainstCatalog(
    drafts.map((draft) => ({
      sku: draft.productSku,
      channel: draft.channel,
      title: draft.title,
      body: draft.body,
      cta: draft.cta,
    })),
  );

  return drafts.map((draft, index) => {
    const comparison = comparisons[index] ?? {
      error: `No encontré ${draft.productSku} en el catálogo local.`,
      diffs: [],
      applyTarget: "",
      fallbackTitle: "",
    };
    const changed = comparison.diffs.filter((diff) => diff.changed).length;
    return {
      id: draft.id,
      kind: "borrador" as const,
      label: `${draft.productSku} · ${draft.channel}`,
      detail: comparison.error
        ? `${authorLine(draft.authorName)} ${comparison.error}`
        : `${authorLine(draft.authorName)} Al aprobar se escribe en ${comparison.applyTarget}${
            changed > 0 ? ` · ${changed} campo(s) cambian` : " · sin cambios detectados"
          }.`,
      href: `/panel/agentes?sku=${encodeURIComponent(draft.productSku)}`,
      actionable: true,
      preview: {
        title: draft.title || "(sin título)",
        body: draft.body || "(sin cuerpo)",
        cta: draft.cta || "",
        applyTarget: comparison.applyTarget,
        diffs: comparison.diffs,
        catalogError: comparison.error,
        fallbackTitle: comparison.fallbackTitle,
      },
    };
  });
}
