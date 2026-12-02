export function CartSummarySectionNote({ rowCount, buyerName }: { rowCount: number; buyerName?: string | null }) {
  return (
    <p className="text-[11px] leading-4 text-muted">
      {rowCount === 0
        ? "Ver productos no registra pedido ni cobra."
        : buyerName
          ? `Entraste como ${buyerName}. Continuar no confirma ni cobra.`
          : "Para pagar necesitas entrar con tu cuenta. Continuar no confirma ni cobra."}
    </p>
  );
}
