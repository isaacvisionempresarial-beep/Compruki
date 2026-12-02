import { type CustomerSizeChoice } from "@/components/store/confirmation-shared";
export { customerSizeFormPreview } from "@/components/store/confirmation-customer-size-form-preview";
export { customerSizeFormSaveState } from "@/components/store/confirmation-customer-size-form-save-state";
export function customerSizeFormLabels(choices: Array<CustomerSizeChoice | null>) {
  const kinds = choices.flatMap((choice) => (choice ? [choice.sizeKind] : []));
  const onlySize = kinds.every((kind) => kind === "tamano");
  const onlyFit = kinds.every((kind) => kind === "talla");
  const saveLabel = onlySize ? "Guardar tamaño" : onlyFit ? "Guardar talla" : "Guardar talla o tamaño";
  const hint = `Mientras sigue pendiente, puedes cambiar ${onlySize ? "el tamaño" : onlyFit ? "la talla" : "la talla o el tamaño"}. El precio guardado no cambia. Sin una elección o sin un cambio el botón queda bloqueado.`;
  return { onlySize, onlyFit, saveLabel, hint };
}
