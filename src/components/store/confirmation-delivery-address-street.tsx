import { fieldClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";

export function ConfirmationDeliveryAddressStreet({
  address,
  setAddress,
  reference,
  setReference,
}: {
  address: string;
  setAddress: (value: string) => void;
  reference: string;
  setReference: (value: string) => void;
}) {
  return (
    <>
      <div className="sm:col-span-2">
        <ConfirmationDeliveryField label="Dirección" htmlFor="address" hint="">
          <input
            id="address"
            name="address"
            required
            autoComplete="street-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            className={fieldClass}
          />
        </ConfirmationDeliveryField>
      </div>
      <div className="sm:col-span-2">
        <ConfirmationDeliveryField
          label="Barrio o referencia"
          htmlFor="reference"
          hint="Opcional. Vacío: se quita. Sin un cambio válido el botón queda bloqueado. El total guardado no cambia."
        >
          <input
            id="reference"
            name="reference"
            autoComplete="off"
            value={reference}
            onChange={(event) => setReference(event.target.value)}
            className={fieldClass}
          />
        </ConfirmationDeliveryField>
      </div>
    </>
  );
}