export function DeliveryFormFooterPreview({ previewText }: { previewText: string | null }) {
  if (!previewText) return null;
  return (
    <p className="text-sm leading-5 text-ink">
      Si guardas, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no cambia.
      <span className="mt-1 block whitespace-pre-line font-normal text-muted">{previewText}</span>
    </p>
  );
}
