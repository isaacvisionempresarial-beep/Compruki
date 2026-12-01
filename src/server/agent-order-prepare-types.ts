export type OrderPrepareSource = "plantilla" | "openai";

export type OrderPreparePack = {
  orderNumber: string;
  ready: boolean;
  blockers: string[];
  checklist: string[];
  handoffText: string;
  via: OrderPrepareSource;
  costEstimateCop: number;
};