import type { CustomerMessageDraft } from "@/server/agent-customer-draft";

export type OrderMessageDraftPanelProps = {
  orderNumber: string;
  phone?: string;
  draft?: CustomerMessageDraft | null;
  policyError?: string | null;
  enabled?: boolean;
};