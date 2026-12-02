import { Field, inputCompactClass } from "@/components/store/checkout-screen-shared";

type Props = { id: string; label: string; hint: string; value: string; onChange: (value: string) => void; inputMode: "tel" | "numeric"; autoComplete: string; required?: boolean };

export function CheckoutDeliveryPersonField({ id, label, hint, value, onChange, inputMode, autoComplete, required }: Props) {
  return (
    <div className="col-span-6 sm:col-span-4 lg:col-span-3">
      <Field label={label} htmlFor={id} hint={hint}>
        <input id={id} name={id} title="Escribirlo no confirma el pedido ni cobra." required={required} inputMode={inputMode} autoComplete={autoComplete}
          value={value} onChange={(event) => onChange(event.target.value)} className={inputCompactClass} />
      </Field>
    </div>
  );
}
