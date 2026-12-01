export type PriceHistoryEntry = {
  id: string;
  changedAt: string;
  actorName: string;
  price: number;
  cost: number;
  shipping: number;
  commissions: number;
  published: boolean;
  available: boolean;
  summary: string;
};
