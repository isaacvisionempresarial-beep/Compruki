import { Field, inputClass } from "@/components/store/checkout-screen-shared";

export function CheckoutDeliveryPersonNameField({
  customerName,
  setCustomerName,
}: {
  customerName: string;
  setCustomerName: (value: string) => void;
}) {
  return (
    <div className="col-span-12">
      <Field label="Nombre" htmlFor="customerName">
        <input
          id="customerName"
          title="Escribirlo no confirma el pedido ni cobra."
          name="customerName"
          required
          autoComplete="name"
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          className={inputClass}
        />
      </Field>
    </div>
  );
}
