import { CheckoutDeliveryPersonField } from "@/components/store/checkout-delivery-person-field";

export function CheckoutDeliveryPersonContactFields({ phone, setPhone, documentId, setDocumentId }: { phone: string; setPhone: (value: string) => void; documentId: string; setDocumentId: (value: string) => void; }) {
  return (
    <>
      <CheckoutDeliveryPersonField id="phone" label="Celular" hint="10 dígitos · inicia en 3" value={phone} onChange={setPhone} inputMode="tel" autoComplete="tel" required />
      <CheckoutDeliveryPersonField id="document" label="Cédula" hint="Opcional" value={documentId} onChange={setDocumentId} inputMode="numeric" autoComplete="off" />
    </>
  );
}
