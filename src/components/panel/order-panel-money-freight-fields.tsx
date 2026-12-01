"use client";

import { FreightMoneyField } from "@/components/panel/order-panel-money-freight-field";
import {
  collectionFreightHint,
  returnFreightHint,
  shippingFreightHint,
} from "@/components/panel/order-panel-money-freight-hints";
import type { FreightFormFieldsProps } from "@/components/panel/order-panel-money-freight-fields-props";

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
}: FreightFormFieldsProps) {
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
