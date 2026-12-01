import { parsePesos, parseVariants, productMargin } from "@/lib/catalog";

export function deriveProductEditorAmounts(
  variantsText: string,
  sizeKind: string,
  amounts: { price: string; cost: string; shipping: string; commissions: string },
  title: string,
  sku: string,
) {
  const price = parsePesos(amounts.price);
  const cost = parsePesos(amounts.cost);
  const shipping = parsePesos(amounts.shipping);
  const commissions = parsePesos(amounts.commissions);
  const amountsReady = price !== null && cost !== null && shipping !== null && commissions !== null;
  const margin = amountsReady
    ? productMargin({ price: price!, cost: cost!, shipping: shipping!, commissions: commissions! })
    : null;
  const draftVariants = parseVariants(variantsText);
  const draftSizeKind = draftVariants.length > 0 ? sizeKind : "";
  const fieldsReady = Boolean(
    title.trim() && sku.trim() && amountsReady && (draftVariants.length === 0 || draftSizeKind),
  );
  return { price, cost, shipping, commissions, margin, draftVariants, draftSizeKind, fieldsReady };
}
