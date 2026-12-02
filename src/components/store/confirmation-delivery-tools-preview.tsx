export function ConfirmationDeliveryToolsPreview({ previewText }: { previewText: string | null }) {
  if (!previewText) return null;
  return (
    <details>
      <summary className="cursor-pointer">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span><span className="mt-0.5 block text-sm font-semibold text-muted">Vista previa al guardar</span></summary>
      <p className="mt-1 text-xs leading-5 text-muted"> El total guardado no cambia.</p><p className="mt-2 text-sm leading-5 whitespace-pre-line text-muted">{previewText}</p>
    </details>
  ); }
