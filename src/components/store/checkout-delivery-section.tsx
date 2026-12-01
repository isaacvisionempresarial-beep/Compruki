import { CheckoutDeliveryPersonFields } from "@/components/store/checkout-delivery-person-fields";
import { CheckoutDeliveryPlaceFields } from "@/components/store/checkout-delivery-place-fields";
import type { CheckoutDeliverySectionProps } from "@/components/store/checkout-delivery-section-props";

export function CheckoutDeliverySection({
  customerName,
  setCustomerName,
  phone,
  setPhone,
  documentId,
  setDocumentId,
  department,
  setDepartment,
  city,
  setCity,
  address,
  setAddress,
  reference,
  setReference,
  cities,
}: CheckoutDeliverySectionProps) {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5" aria-labelledby="entrega-titulo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Entrega</p>
      <h2 id="entrega-titulo" className="mt-0.5 text-sm font-semibold">
        Quién recibe
      </h2>
      <div className="mt-2 grid grid-cols-12 gap-x-2 gap-y-2">
        <CheckoutDeliveryPersonFields
          customerName={customerName}
          setCustomerName={setCustomerName}
          phone={phone}
          setPhone={setPhone}
          documentId={documentId}
          setDocumentId={setDocumentId}
        />
        <CheckoutDeliveryPlaceFields
          department={department}
          setDepartment={setDepartment}
          city={city}
          setCity={setCity}
          address={address}
          setAddress={setAddress}
          reference={reference}
          setReference={setReference}
          cities={cities}
        />
      </div>
    </section>
  );
}
