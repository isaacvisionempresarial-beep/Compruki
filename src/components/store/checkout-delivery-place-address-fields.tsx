import { Field, inputClass } from "@/components/store/checkout-screen-shared";

export function CheckoutDeliveryPlaceAddressFields({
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
      <div className="col-span-12 sm:col-span-8 lg:col-span-7">
        <Field label="Dirección" htmlFor="address">
          <input
            id="address"
            title="Escribirla no confirma el pedido ni cobra."
            name="address"
            required
            autoComplete="street-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            className={inputClass}
          />
        </Field>
      </div>
      <div className="col-span-12 sm:col-span-4 lg:col-span-5">
        <Field label="Barrio / ref." htmlFor="reference" hint="Opcional">
          <input
            id="reference"
            title="Escribirla no confirma el pedido ni cobra."
            name="reference"
            autoComplete="off"
            value={reference}
            onChange={(event) => setReference(event.target.value)}
            className={inputClass}
          />
        </Field>
      </div>
    </>
  );
}
