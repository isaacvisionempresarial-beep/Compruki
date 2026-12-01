"use client";

import { FreightMoneyField } from "@/components/panel/order-panel-money-freight-field";
import { collectionFreightHint, returnFreightHint, shippingFreightHint } from "@/components/panel/order-panel-money-freight-hints";
import type { FreightFormFieldsProps } from "@/components/panel/order-panel-money-freight-fields-props";

export function FreightFormFieldsBody(props: FreightFormFieldsProps) {
  const manage = props.canManageOrderMoney;
  return (
    <>
      <FreightMoneyField
        id={`flete-${props.order.id}`} name="actualShipping" label="Flete real del envío"
        value={props.shipping} onChange={props.setShipping} canManageOrderMoney={manage}
        help={shippingFreightHint(manage, props.withoutCost)} show={props.showShipping}
      />
      <FreightMoneyField
        id={`recaudo-${props.order.id}`} name="collectionCost" label="Recaudo real"
        value={props.collection} onChange={props.setCollection} canManageOrderMoney={manage}
        help={collectionFreightHint(manage, props.withoutCost)} show={props.showCollection}
      />
      <FreightMoneyField
        id={`devolucion-${props.order.id}`} name="returnFreight" label="Flete de la devolución"
        value={props.returning} onChange={props.setReturning} canManageOrderMoney={manage}
        help={returnFreightHint(manage, props.canSaveReturn, props.returnReady)} show={props.showReturn}
      />
    </>
  );
}
