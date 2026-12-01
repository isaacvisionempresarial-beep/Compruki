export type SupportDraftSource = "plantilla" | "openai";

export type SupportResolutionDraft = {
  orderNumber: string;
  bullets: string[];
  customerNote: string;
  via: SupportDraftSource;
  costEstimateCop: number;
};