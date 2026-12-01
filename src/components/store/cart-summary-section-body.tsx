import Link from "next/link";
import { CartSummarySectionActions } from "@/components/store/cart-summary-section-actions";

type Props = { rowCount: number; canContinue: boolean; blockedHint: string; buyerName?: string | null };

export function CartSummarySectionBody({ rowCount, canContinue, blockedHint, buyerName }: Props) {
  return (
    <div className="space-y-2 px-3.5 py-3">
      <CartSummarySectionActions canContinue={canContinue} rowCount={rowCount} blockedHint={blockedHint} />
      <p className="text-[11px] leading-4 text-muted">
        {rowCount === 0
          ? "Ver productos no registra pedido ni cobra."
          : buyerName
            ? `Entraste como ${buyerName}. Continuar no confirma ni cobra.`
            : "Para pagar necesitas entrar con tu cuenta. Continuar no confirma ni cobra."}
      </p>
      <Link
        href="/tienda"
        title="Seguir viendo no cambia precios ni crea pedido."
        className="inline-flex text-xs font-semibold text-accent-strong hover:underline"
      >
        Seguir mirando la tienda
      </Link>
    </div>
  );
}
