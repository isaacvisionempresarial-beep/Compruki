"use client";

import { useActionState } from "react";
import { saveOrderLinesAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { linesFormDerived } from "@/components/panel/order-panel-lines-form-derived";
import { useOrderPanelLinesFormSync } from "@/components/panel/order-panel-lines-form-sync";
import type { OrderPanelLinesFormProps } from "@/components/panel/order-panel-lines-form-props";

export function useOrderPanelLinesForm({ order, products, canManageOrderMoney }: OrderPanelLinesFormProps) {
  const [linesState, linesAction, linesPending] = useActionState(saveOrderLinesAction, initialState);
  const { lines, setLines, choiceEpoch, signature } = useOrderPanelLinesFormSync(order, linesState);
  const { canSave, helpCopy } = linesFormDerived(order, lines, products, canManageOrderMoney, signature);
  return { linesState, linesAction, linesPending, lines, setLines, choiceEpoch, canSave, helpCopy };
}
