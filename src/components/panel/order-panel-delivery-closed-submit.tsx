import { FormTools } from "@/components/panel/order-panel-shared";

export function ClosedDepartmentFormSubmit({ orderId, error, pending, canSave }: { orderId: string; error: { orderId?: string | null; error?: string | null }; pending: boolean; canSave: boolean }) {
  return (
    <>
      {error.orderId === orderId && error.error ? <p role="alert" className="text-sm font-semibold text-danger">{error.error}</p> : null}
      <FormTools><button type="submit" disabled={pending || !canSave} className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"}`}>Anotar departamento</button></FormTools>
    </>
  );
}
