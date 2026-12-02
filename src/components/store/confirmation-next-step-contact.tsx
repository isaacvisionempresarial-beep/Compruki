export function ConfirmationNextStepContact({ contactHref }: { contactHref: string | null }) {
  if (!contactHref) return null;
  return (
    <a href={contactHref} target="_blank" rel="noopener noreferrer" title="Abre WhatsApp a mano. Compruki no envía. El total guardado no cambia."
      className="inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">WhatsApp</a>
  );
}
