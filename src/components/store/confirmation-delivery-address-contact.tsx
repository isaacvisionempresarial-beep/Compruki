import { ConfirmationDeliveryAddressContactName } from "@/components/store/confirmation-delivery-address-contact-name";
import { ConfirmationDeliveryAddressContactIds } from "@/components/store/confirmation-delivery-address-contact-ids";

export function ConfirmationDeliveryAddressContact({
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
      <ConfirmationDeliveryAddressContactName customerName={customerName} setCustomerName={setCustomerName} />
      <ConfirmationDeliveryAddressContactIds
        phone={phone}
        setPhone={setPhone}
        documentId={documentId}
        setDocumentId={setDocumentId}
      />
    </>
  );
}
