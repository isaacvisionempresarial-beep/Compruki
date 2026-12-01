import { type CustomerOrder } from "@/lib/store-order";
import { type CustomerSizeChoice } from "@/components/store/confirmation-shared";

export { customerSizeFormPreview } from "@/components/store/confirmation-customer-size-form-preview";

export function customerSizeFormLabels(choices: Array<CustomerSizeChoice | null>) {
  const kinds = choices.flatMap((choice) => (choice ? [choice.sizeKind] : []));
  const onlySize = kinds.every((kind) => kind === "tamano");
  const onlyFit = kinds.every((kind) => kind === "talla");
  const saveLabel = onlySize ? "Guardar tamaño" : onlyFit ? "Guardar talla" : "Guardar talla o tamaño";
  const hint = onlySize
    ? "Mientras sigue pendiente, puedes cambiar el tamaño. El precio guardado no cambia. Sin una elección o sin un cambio el botón queda bloqueado."
    : onlyFit
      ? "Mientras sigue pendiente, puedes cambiar la talla. El precio guardado no cambia. Sin una elección o sin un cambio el botón queda bloqueado."
      : "Mientras sigue pendiente, puedes cambiar la talla o el tamaño. El precio guardado no cambia. Sin una elección o sin un cambio el botón queda bloqueado.";
  return { onlySize, onlyFit, saveLabel, hint };
}

export function customerSizeFormSaveState(
  order: CustomerOrder,
  choices: Array<CustomerSizeChoice | null>,
  picked: string[],
) {
  const incomplete = choices.some((choice, index) => choice && !choice.variants.includes(picked[index] ?? ""));
  const unchanged = order.lines.every((line, index) => (picked[index] ?? "") === (line.variant ?? ""));
  const canSave = !incomplete && !unchanged;
  const wasMissing = choices.some(
    (choice, index) => choice && !choice.variants.includes(order.lines[index]?.variant ?? ""),
  );
  return { canSave, wasMissing };
}
