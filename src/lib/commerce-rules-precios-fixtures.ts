export const FAJA_LINE = { sku: "SKU-1", title: "Faja", unitPrice: 80_000, quantity: 1 };

export const FAJA_SIZED_LINE = { ...FAJA_LINE, variant: "Negro L", sizeKind: "talla" as const };
