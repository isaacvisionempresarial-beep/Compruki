import Link from "next/link";
const continueText = "Continuar · pagas al recibir", continueTitle = "Continuar no confirma el pedido ni cobra.";
export function CartSummarySectionActions({ canContinue, rowCount, blockedHint }: { canContinue: boolean; rowCount: number; blockedHint: string }) {
  if (canContinue) {
    return <Link href="/tienda/pagar" title={continueTitle} className="inline-flex h-10 w-full items-center justify-center rounded-[12px] bg-accent px-3 text-sm font-extrabold text-primary-dark shadow-[0_12px_28px_-16px_rgb(37_199_165/0.95)] transition-transform hover:-translate-y-0.5">{continueText}</Link>;
  }
  if (rowCount > 0) {
    return (
      <>
        <button type="button" disabled title={continueTitle} className="inline-flex h-10 w-full cursor-not-allowed items-center justify-center rounded-[12px] bg-accent px-3 text-sm font-extrabold text-primary-dark opacity-55">{continueText}</button>
        <p className="text-sm leading-5 text-coral-strong">{blockedHint}</p>
      </>
    );
  }
  return (
    <Link href="/tienda" title="Verlos no cambia los precios publicados ni crea un pedido."
      className="inline-flex h-10 w-full items-center justify-center rounded-[12px] bg-primary px-3 text-sm font-semibold text-on-dark">Ver productos</Link>
  );
}
