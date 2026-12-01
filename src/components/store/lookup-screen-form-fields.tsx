import { lookupInputClass } from "@/components/store/lookup-screen-shared";

export function LookupScreenFormFields({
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
      <ul className="grid gap-2 rounded-[10px] border border-line bg-canvas px-3 py-2 text-xs leading-5 text-muted sm:grid-cols-2">
        <li>
          <span className="font-semibold text-ink">Número</span>
          <span className="mt-0.5 block">Empieza por P- (ej. P-2001).</span>
        </li>
        <li>
          <span className="font-semibold text-ink">Celular</span>
          <span className="mt-0.5 block">10 dígitos, inicia en 3. Debe coincidir.</span>
        </li>
      </ul>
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