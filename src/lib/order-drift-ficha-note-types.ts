export type FichaDrift = {
  priceNumbers: string[]; storedPrices: number[]; costNumbers: string[]; pendingNumbers: string[];
  cancelNumbers: string[]; incidenceNumbers: string[]; returnedNumbers: string[];
  costFields: Array<{ label: string; current: number; stored: number[] }>;
};
