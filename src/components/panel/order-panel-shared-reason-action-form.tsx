import { MotivoMessagePreview } from "@/components/panel/order-panel-shared-motivo-preview";
import { ReasonActionFields } from "@/components/panel/order-panel-shared-reason-action-fields";
import { ReasonActionTools } from "@/components/panel/order-panel-shared-reason-action-tools";
import type { ReasonActionFormProps } from "@/components/panel/order-panel-shared-reason-action-props";

export function ReasonActionForm({ order, item, action, pending, error, reason, setReason, spoken, canApply, status }: ReasonActionFormProps) {
  return (
    <form action={action} className="basis-full grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <ReasonActionFields order={order} itemId={item.id} reason={reason} setReason={setReason} />
      <MotivoMessagePreview order={order} next={spoken} canSave={canApply} status={status} lead="Si aplicas, el mensaje para el cliente queda así. El total guardado no cambia." />
      {error ? <p role="alert" className="text-sm font-semibold text-danger">{error}</p> : null}
      <ReasonActionTools label={item.label} tone={item.tone} pending={pending} canApply={canApply} />
    </form>
  );
}
