import Link from "next/link";
import { CartSummarySectionActions } from "@/components/store/cart-summary-section-actions";
import { CartSummarySectionNote } from "@/components/store/cart-summary-section-note";

type Props = { rowCount: number; canContinue: boolean; blockedHint: string; buyerName?: string | null };

export function CartSummarySectionBody({ rowCount, canContinue, blockedHint, buyerName }: Props) {
  return (
    <div className="space-y-2 px-3.5 py-3">
      <CartSummarySectionActions canContinue={canContinue} rowCount={rowCount} blockedHint={blockedHint} />
      <CartSummarySectionNote rowCount={rowCount} buyerName={buyerName} />
      <Link href="/tienda" title="Seguir viendo no cambia precios ni crea pedido." className="inline-flex text-xs font-semibold text-accent-strong hover:underline">Seguir mirando la tienda</Link>
    </div>
  );
}
