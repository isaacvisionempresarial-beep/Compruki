export function StoreShellHeaderContact({ contactHref }: { contactHref: string | null }) {
  if (!contactHref) return null;
  return (
    <a href={contactHref} target="_blank" rel="noopener noreferrer" title="Abre WhatsApp a mano. Compruki no envía."
      className="hidden h-10 items-center rounded-[12px] border border-line bg-canvas/90 px-3 text-sm font-semibold transition-colors hover:border-accent/40 hover:bg-card sm:inline-flex">WhatsApp</a>
  );
}
