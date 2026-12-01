import type { CampaignDraft } from "@/server/agent-campaign-draft";

export type CampaignDraftPanelProps = {
  products: Array<{ sku: string; title: string }>;
  selectedSku: string;
  draft?: CampaignDraft | null;
  preserveQuery?: string;
  preserveCategory?: string;
  preserveContentSku?: string;
  enabled?: boolean;
  canTurnOn?: boolean;
};