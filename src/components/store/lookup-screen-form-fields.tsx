import { LookupScreenFormInputs } from "@/components/store/lookup-screen-form-inputs";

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
      <LookupScreenFormInputs number={number} setNumber={setNumber} phone={phone} setPhone={setPhone} />
    </>
  );
}
