export function CustomerBuyerNotePreview({ next }: { next: string }) {
  return (
    <p className="mt-2 text-sm leading-5 text-ink">
      {next ? "Si guardas, la tienda ve este aviso. El total guardado no cambia." : "Si guardas, se quita el aviso. El total guardado no cambia."}
      {next ? <span className="mt-1 block font-normal text-muted">{next}</span> : null}
    </p>
  );
}
