"use client";

import { CampaignDraftPanelEmpty } from "@/components/panel/campaign-draft-panel-empty";
import { CampaignDraftPanelForm } from "@/components/panel/campaign-draft-panel-form";
import { CampaignDraftPanelIntro } from "@/components/panel/campaign-draft-panel-intro";
import { CampaignDraftPanelResult } from "@/components/panel/campaign-draft-panel-result";
import type { CampaignDraftPanelProps } from "@/components/panel/campaign-draft-panel-props";

export function CampaignDraftPanel({
  products,
  selectedSku,
  draft = null,
  preserveQuery = "",
  preserveCategory = "",
  preserveContentSku = "",
  enabled = true,
  canTurnOn = false,
}: CampaignDraftPanelProps) {
  return (
    <section className="mt-6" aria-labelledby="publicidad">
      <CampaignDraftPanelIntro enabled={enabled} canTurnOn={canTurnOn} />
      <CampaignDraftPanelForm
        products={products}
        selectedSku={selectedSku}
        preserveQuery={preserveQuery}
        preserveCategory={preserveCategory}
        preserveContentSku={preserveContentSku}
        enabled={enabled}
      />
      {draft ? (
        <CampaignDraftPanelResult draft={draft} />
      ) : (
        <CampaignDraftPanelEmpty selectedSku={selectedSku} />
      )}
    </section>
  );
}
