export type AddLineProduct = {
  sku: string;
  title: string;
  price: number;
  cost: number;
  shipping: number;
  commissions: number;
  sizeKind?: "talla" | "tamano";
};

export function buildLineFromProduct(
  product: AddLineProduct,
  input: { variant: string; quantity: number },
) {
  const variant = input.variant.trim();
  return {
    sku: product.sku,
    title: product.title,
    unitPrice: product.price,
    unitCost: product.cost,
    unitShipping: product.shipping,
    unitCommissions: product.commissions,
    quantity: input.quantity,
    ...(variant ? { variant, ...(product.sizeKind ? { sizeKind: product.sizeKind } : {}) } : {}),
  };
}
