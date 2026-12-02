import { CheckoutDeliveryPersonFields } from "@/components/store/checkout-delivery-person-fields";
import { CheckoutDeliveryPlaceFields } from "@/components/store/checkout-delivery-place-fields";
import { CheckoutDeliverySectionHeading } from "@/components/store/checkout-delivery-section-heading";
import type { CheckoutDeliverySectionProps } from "@/components/store/checkout-delivery-section-props";
export function CheckoutDeliverySection(props: CheckoutDeliverySectionProps) {
  return <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5" aria-labelledby="entrega-titulo">
    <CheckoutDeliverySectionHeading />
    <div className="mt-2 grid grid-cols-12 gap-x-2 gap-y-2">
      <CheckoutDeliveryPersonFields {...props} />
      <CheckoutDeliveryPlaceFields {...props} />
    </div>
  </section>;
}
