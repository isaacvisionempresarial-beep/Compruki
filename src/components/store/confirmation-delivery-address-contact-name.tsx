import { fieldClass } from "@/components/store/confirmation-shared";
import { ConfirmationDeliveryField } from "@/components/store/confirmation-delivery-field";

export function ConfirmationDeliveryAddressContactName({
  customerName,
  setCustomerName,
}: {
  customerName: string;
  setCustomerName: (value: string) => void;
}) {
  return (
    <div className="sm:col-span-2">
      <ConfirmationDeliveryField label="Nombre de quien recibe" htmlFor="customerName" hint="">
        <input
          id="customerName"
          name="customerName"
          required
          autoComplete="name"
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          className={fieldClass}
        />
      </ConfirmationDeliveryField>
    </div>
  );
}
