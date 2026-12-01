import type { FreightFormFieldsProps } from "@/components/panel/order-panel-money-freight-fields-props";
import type { StoreOrder } from "@/lib/store-order";

export type FreightFormBodyProps = {
  order: StoreOrder;
  canManageOrderMoney: boolean;
  freightAction: (payload: FormData) => void;
  showShipping: boolean;
  showCollection: boolean;
  showReturn: boolean;
  withoutCost: boolean;
  canSaveReturn: boolean;
  returnReady: boolean;
  canSave: boolean;
  returnPreview: string | null;
  realizedPreview: string | null;
  shipping: string;
  setShipping: (value: string) => void;
  collection: string;
  setCollection: (value: string) => void;
  returning: string;
  setReturning: (value: string) => void;
  freightPending: boolean;
  freightError: string | null;
};

export function freightFormBodyFieldProps(props: FreightFormBodyProps): FreightFormFieldsProps {
  const { order, showShipping, showCollection, showReturn, canManageOrderMoney, withoutCost, canSaveReturn, returnReady, shipping, setShipping, collection, setCollection, returning, setReturning } = props;
  return {
    order,
    showShipping,
    showCollection,
    showReturn,
    canManageOrderMoney,
    withoutCost,
    canSaveReturn,
    returnReady,
    shipping,
    setShipping,
    collection,
    setCollection,
    returning,
    setReturning,
  };
}