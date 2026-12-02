export function CartQuantityStepButton({ action, label, onClick, children }: { action: string; label: string; onClick: () => void; children: string }) {
  return (
    <button type="button" className="inline-flex w-8 items-center justify-center text-sm text-muted hover:bg-accent-tint" aria-label={`${action} cantidad de ${label}`} title="Cambiarla no registra pedido ni cobra." onClick={onClick}>{children}</button>
  );
}
