import { ConfirmationDeliveryAddressContactName } from "@/components/store/confirmation-delivery-address-contact-name";
import { ConfirmationDeliveryAddressContactIds } from "@/components/store/confirmation-delivery-address-contact-ids";
type Setter = (value: string) => void;
export function ConfirmationDeliveryAddressContact({ customerName, setCustomerName, phone, setPhone, documentId, setDocumentId }: {
  customerName: string; setCustomerName: Setter; phone: string; setPhone: Setter; documentId: string; setDocumentId: Setter;
}) {
  return (
    <>
      <ConfirmationDeliveryAddressContactName customerName={customerName} setCustomerName={setCustomerName} />
      <ConfirmationDeliveryAddressContactIds phone={phone} setPhone={setPhone} documentId={documentId} setDocumentId={setDocumentId} />
    </>
  );
}
