import { lookupInputClass } from "@/components/store/lookup-screen-shared";

export function LookupScreenFormInputs({
  number,
  setNumber,
  phone,
  setPhone,
}: {
  number: string;
  setNumber: (value: string) => void;
  phone: string;
  setPhone: (value: string) => void;
}) {
  return (
    <>
      <div>
        <label htmlFor="number" className="mb-1 block text-sm font-semibold">
          Número del pedido
        </label>
        <input
          id="number"
          name="number"
          required
          autoComplete="off"
          inputMode="text"
          placeholder="P-2001"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          className={lookupInputClass}
        />
        <p className="mt-1 text-xs text-muted">Consultar no cobra ni cambia el total guardado.</p>
      </div>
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
    </>
  );
}
