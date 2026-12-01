import { CheckoutDeliveryPersonContactFields } from "@/components/store/checkout-delivery-person-contact-fields";
import { CheckoutDeliveryPersonNameField } from "@/components/store/checkout-delivery-person-name-field";

export function CheckoutDeliveryPersonFields({
  customerName,
  setCustomerName,
  phone,
  setPhone,
  documentId,
  setDocumentId,
}: {
  customerName: string;
  setCustomerName: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
  documentId: string;
  setDocumentId: (value: string) => void;
}) {
  return (
    <>
      <p className="col-span-12 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Persona</p>
      <CheckoutDeliveryPersonNameField customerName={customerName} setCustomerName={setCustomerName} />
      <CheckoutDeliveryPersonContactFields
        phone={phone}
        setPhone={setPhone}
        documentId={documentId}
        setDocumentId={setDocumentId}
      />
    </>
  );
}
