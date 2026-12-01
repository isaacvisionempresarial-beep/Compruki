import { parsePesos } from "@/lib/catalog";
import {
  fichaDrift,
  outsideCostCopyNote,
  skuCostGroupNote,
  skuCostGroups,
} from "@/lib/store-order";
import type { DeriveSkuCostApplyViewInput } from "@/components/panel/catalog-sku-cost-apply-derived-types";

export function deriveSkuCostApplyView({ product, lines, amounts, state }: DeriveSkuCostApplyViewInput) {
  const saved = fichaDrift(lines, {
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  });
  const dirty =
    parsePesos(amounts.cost) !== product.cost ||
    parsePesos(amounts.shipping) !== product.shipping ||
    parsePesos(amounts.commissions) !== product.commissions;
  const groups = skuCostGroups(lines, {
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  });
  const plan = skuCostGroupNote(groups);
  const outsideCopy = outsideCostCopyNote(lines, {
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  });
  const countedLabel =
    groups.counted.length === 1 ? "1 pedido que ya cuenta" : `${groups.counted.length} pedidos que ya cuentan`;
  const outsideLabel =
    groups.outside.length === 1 ? "1 pedido que sigue fuera" : `${groups.outside.length} pedidos que siguen fuera`;
  const showBlock = saved.costNumbers.length > 0 || state.saved > 0;

  return {
    saved,
    dirty,
    groups,
    plan,
    outsideCopy,
    countedLabel,
    outsideLabel,
    showBlock,
  };
}