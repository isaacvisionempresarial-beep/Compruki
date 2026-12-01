import type { CampaignDraftPanelFormProps } from "@/components/panel/campaign-draft-panel-form-props";

type PreserveProps = Pick<CampaignDraftPanelFormProps, "preserveQuery" | "preserveCategory" | "preserveContentSku">;

export function CampaignDraftPanelFormPreserves({ preserveQuery, preserveCategory, preserveContentSku }: PreserveProps) {
  return (
    <>
      {preserveQuery ? <input type="hidden" name="q" value={preserveQuery} /> : null}
      {preserveCategory ? <input type="hidden" name="categoria" value={preserveCategory} /> : null}
      {preserveContentSku ? <input type="hidden" name="sku" value={preserveContentSku} /> : null}
    </>
  );
}