export function DropiRefFormPreview({ previewText, wouldUnlockPrepare }: { previewText: string | null; wouldUnlockPrepare: boolean }) {
  if (!previewText) return null;
  return (
    <p className="text-sm leading-5 text-ink">
      Si anotas, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no cambia.
      {wouldUnlockPrepare ? " Con ese número el pedido queda listo para Pasar a preparación. Anotarlo no lo envía." : ""}
      <span className="mt-1 block whitespace-pre-line font-normal text-muted">{previewText}</span>
    </p>
  );
}
