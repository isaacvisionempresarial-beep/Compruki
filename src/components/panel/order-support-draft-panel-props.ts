import type { SupportResolutionDraft } from "@/server/agent-support-draft";

export type OrderSupportDraftPanelProps = {
  orderNumber: string;
  phone?: string;
  draft?: SupportResolutionDraft | null;
  policyError?: string | null;
  enabled?: boolean;
};