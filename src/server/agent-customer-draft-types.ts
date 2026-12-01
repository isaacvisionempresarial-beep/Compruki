export type CustomerDraftSource = "plantilla" | "openai";

export type CustomerMessageDraft = {
  orderNumber: string;
  text: string;
  via: CustomerDraftSource;
  costEstimateCop: number;
};