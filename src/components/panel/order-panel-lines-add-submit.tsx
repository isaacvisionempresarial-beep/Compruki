import { FormTools } from "@/components/panel/order-panel-shared";

export function AddProductFormSubmit({
  orderId,
  error,
  addPending,
  canAdd,
}: {
  orderId: string;
  error: string | null | undefined;
  addPending: boolean;
  canAdd: boolean;
}) {
  return (
    <>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          title="Agregarlo puede cambiar el total guardado. No es dinero cobrado."
          disabled={addPending || !canAdd}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            addPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          Agregar producto
        </button>
      </FormTools>
    </>
  );
}
