"use client";

import { FreightMoneyField } from "@/components/panel/order-panel-money-freight-field";
import {
  collectionFreightHint,
  returnFreightHint,
  shippingFreightHint,
} from "@/components/panel/order-panel-money-freight-hints";
import type { StoreOrder } from "@/lib/store-order";

export function FreightFormFields({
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
}: {
  order: StoreOrder;
  showShipping: boolean;
  showCollection: boolean;
  showReturn: boolean;
  canManageOrderMoney: boolean;
  withoutCost: boolean;
  canSaveReturn: boolean;
  returnReady: boolean;
  shipping: string;
  setShipping: (value: string) => void;
  collection: string;
  setCollection: (value: string) => void;
  returning: string;
  setReturning: (value: string) => void;
}) {
  return (
    <>
      <FreightMoneyField
        id={`flete-${order.id}`}
        name="actualShipping"
        label="Flete real del envío"
        value={shipping}
        onChange={setShipping}
        canManageOrderMoney={canManageOrderMoney}
        help={shippingFreightHint(canManageOrderMoney, withoutCost)}
        show={showShipping}
      />
      <FreightMoneyField
        id={`recaudo-${order.id}`}
        name="collectionCost"
        label="Recaudo real"
        value={collection}
        onChange={setCollection}
        canManageOrderMoney={canManageOrderMoney}
        help={collectionFreightHint(canManageOrderMoney, withoutCost)}
        show={showCollection}
      />
      <FreightMoneyField
        id={`devolucion-${order.id}`}
        name="returnFreight"
        label="Flete de la devolución"
        value={returning}
        onChange={setReturning}
        canManageOrderMoney={canManageOrderMoney}
        help={returnFreightHint(canManageOrderMoney, canSaveReturn, returnReady)}
        show={showReturn}
      />
    </>
  );
}
