import { sizeChoiceLabel } from "@/lib/catalog";
import { fieldClass, type CustomerSizeChoice } from "@/components/store/confirmation-shared";

type Props = { index: number; choice: CustomerSizeChoice; picked: string; onPick: (value: string) => void };

export function CustomerSizeFormLinePick({ index, choice, picked, onPick }: Props) {
  return (
    <label className="mt-2 block font-semibold" htmlFor={`linea-talla-${index}`}>
      {choice.sizeKind === "tamano" ? "Tamaño" : "Talla"}
      <select
        id={`linea-talla-${index}`}
        title={choice.sizeKind === "tamano" ? "Elegirlo no cambia el total guardado ni cobra." : "Elegirla no cambia el total guardado ni cobra."}
        name="next"
        value={picked}
        onChange={(event) => onPick(event.target.value)}
        className={`mt-1 ${fieldClass}`}
      >
        <option value="">{choice.sizeKind === "tamano" ? "Elige el tamaño" : "Elige la talla"}</option>
        {choice.variants.map((name) => (
          <option key={name} value={name}>
            {sizeChoiceLabel(choice.sizeKind, name)}
          </option>
        ))}
      </select>
    </label>
  );
}
