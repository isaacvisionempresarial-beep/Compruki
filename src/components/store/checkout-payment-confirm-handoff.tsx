import { formatCop } from "@/lib/format";

export function CheckoutPaymentConfirmHandoff({ handoff, total }: { handoff: string | null; total: number }) {
  if (!handoff) return <p className="mt-3 text-xs leading-5 text-muted">Completa los datos y acepta las condiciones. Sin eso el botón queda bloqueado. Nadie cobra aquí.</p>;
  return (
    <details className="mt-3"><summary className="cursor-pointer" title="Abrirla no confirma el pedido ni cobra.">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span><span className="mt-0.5 block text-sm font-semibold text-muted">Vista previa del texto de entrega</span>
      </summary><p className="mt-1 text-xs leading-5 text-muted">Abrirla no confirma el pedido ni cobra.</p>
      <p className="mt-2 text-sm leading-5 text-ink">Si confirmas, el pedido queda pendiente por {formatCop(total)}. Nadie cobra aquí.<span className="mt-1 block font-normal whitespace-pre-wrap text-muted">{handoff}</span></p>
    </details>
  );
}
