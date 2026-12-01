export type CampaignDraftPanelFormProps = {
  products: Array<{ sku: string; title: string }>;
  selectedSku: string;
  preserveQuery: string;
  preserveCategory: string;
  preserveContentSku: string;
  enabled: boolean;
};