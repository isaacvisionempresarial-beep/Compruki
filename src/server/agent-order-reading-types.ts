export type OrderReadingSource = "cifras" | "openai";

export type OrderReading = {
  orderNumber: string;
  bullets: string[];
  via: OrderReadingSource;
  costEstimateCop: number;
};