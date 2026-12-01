import type { LinesFormItemProps } from "@/components/panel/order-panel-lines-form-item-props";

export type LinesFormItemQuantityProps = Pick<
  LinesFormItemProps,
  "line" | "index" | "orderId" | "lines" | "setLines" | "canManageOrderMoney"
>;