import { SaasGuidePanelOff } from "@/components/panel/saas-guide-panel-off";
import { SaasGuidePanelForm } from "@/components/panel/saas-guide-panel-form";
import { SaasGuidePanelResult } from "@/components/panel/saas-guide-panel-result";
import type { SaasGuidePanelProps } from "@/components/panel/saas-guide-panel-props";

export function SaasGuidePanelBody({ guide = null, preserveQuery = "", preserveCategory = "", preserveContentSku = "", preserveCampaignSku = "", enabled = true, canTurnOn = false }: SaasGuidePanelProps) {
  return (
    <>
      {!enabled ? <SaasGuidePanelOff canTurnOn={canTurnOn} /> : null}
      <SaasGuidePanelForm preserveQuery={preserveQuery} preserveCategory={preserveCategory} preserveContentSku={preserveContentSku} preserveCampaignSku={preserveCampaignSku} enabled={enabled} />
      <SaasGuidePanelResult guide={guide} />
    </>
  );
}
