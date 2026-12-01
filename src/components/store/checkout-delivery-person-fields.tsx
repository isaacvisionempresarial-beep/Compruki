import { Field, inputClass, inputCompactClass } from "@/components/store/checkout-screen-shared";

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
      <div className="col-span-6 sm:col-span-4 lg:col-span-3">
        <Field label="Celular" htmlFor="phone" hint="10 dígitos · inicia en 3">
          <input
            id="phone"
            title="Escribirlo no confirma el pedido ni cobra."
            name="phone"
            required
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={inputCompactClass}
          />
        </Field>
      </div>
      <div className="col-span-6 sm:col-span-4 lg:col-span-3">
        <Field label="Cédula" htmlFor="document" hint="Opcional">
          <input
            id="document"
            title="Escribirlo no confirma el pedido ni cobra."
            name="document"
            inputMode="numeric"
            autoComplete="off"
            value={documentId}
            onChange={(event) => setDocumentId(event.target.value)}
            className={inputCompactClass}
          />
        </Field>
      </div>
    </>
  );
}