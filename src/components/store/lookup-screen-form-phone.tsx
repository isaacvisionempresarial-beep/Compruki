import { lookupInputClass } from "@/components/store/lookup-screen-shared";

type Props = { phone: string; setPhone: (value: string) => void };

export function LookupScreenFormPhone({ phone, setPhone }: Props) {
  return (
    <div>
      <label htmlFor="phone" className="mb-1 block text-sm font-semibold">
        Celular
      </label>
      <input
        id="phone"
        name="phone"
        required
        inputMode="tel"
        autoComplete="tel"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        className={lookupInputClass}
      />
      <p className="mt-1 text-xs text-muted">
        El mismo de 10 dígitos que dejaste al pedir. Sin número y celular válidos el botón queda bloqueado. Consultar no
        cobra ni cambia el total guardado.
      </p>
    </div>
  );
}
