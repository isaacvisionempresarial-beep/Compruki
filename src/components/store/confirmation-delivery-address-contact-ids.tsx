import { fieldClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";

export function ConfirmationDeliveryAddressContactIds({
  phone,
  setPhone,
  documentId,
  setDocumentId,
}: {
  phone: string;
  setPhone: (value: string) => void;
  documentId: string;
  setDocumentId: (value: string) => void;
}) {
  return (
    <>
      <ConfirmationDeliveryField label="Celular" htmlFor="phone" hint="10 dígitos, empieza por 3. El total guardado no cambia.">
        <input
          id="phone"
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className={fieldClass}
        />
      </ConfirmationDeliveryField>
      <ConfirmationDeliveryField
        label="Cédula de quien recibe"
        htmlFor="document"
        hint="Opcional. De 6 a 10 dígitos, sin puntos. Vacío: se quita. El total guardado no cambia."
      >
        <input
          id="document"
          name="document"
          inputMode="numeric"
          autoComplete="off"
          value={documentId}
          onChange={(event) => setDocumentId(event.target.value)}
          className={fieldClass}
        />
      </ConfirmationDeliveryField>
    </>
  );
}
