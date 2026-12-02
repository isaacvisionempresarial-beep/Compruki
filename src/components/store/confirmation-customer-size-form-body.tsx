import { type CustomerOrder } from "@/lib/store-order";
import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import type { CustomerSizeFormState } from "@/components/store/confirmation-customer-size-form-state";
import { CustomerSizeFormFooter } from "@/components/store/confirmation-customer-size-form-footer";
import { CustomerSizeFormLines } from "@/components/store/confirmation-customer-size-form-lines";

export function CustomerSizeFormBody({ order, token, images, choices, form }: { order: CustomerOrder; token: string; images: CustomerImages[]; choices: Array<CustomerSizeChoice | null>; form: CustomerSizeFormState }) {
  return (
    <>
      <input type="hidden" name="orderId" value={order.id} /><input type="hidden" name="token" value={token} /><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p><h2 className="mt-0.5 text-sm font-semibold">Productos</h2>
      <CustomerSizeFormLines order={order} images={images} choices={choices} picked={form.picked} onPick={form.onPick} />
      <CustomerSizeFormFooter order={order} hint={form.hint} preview={form.preview} error={form.error} pending={form.pending} canSave={form.canSave} saveLabel={form.saveLabel} />
    </>
  );
}
