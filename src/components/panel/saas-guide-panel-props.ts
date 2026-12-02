import type { SaasGuide } from "@/server/agent-saas-guide";

export type SaasGuidePanelProps = {
  guide?: SaasGuide | null; preserveQuery?: string; preserveCategory?: string; preserveContentSku?: string; preserveCampaignSku?: string; enabled?: boolean; canTurnOn?: boolean;
};
