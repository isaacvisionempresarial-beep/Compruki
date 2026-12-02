import { PrivacySectionsFooter } from "@/app/tienda/privacidad/privacidad-sections-footer";
import { PrivacySectionsList } from "@/app/tienda/privacidad/privacidad-sections-list";
export function PrivacySections() {
  return (
    <section className="elevate-1 rounded-[14px] border border-line bg-card px-3.5 py-3.5" aria-labelledby="privacidad-lista">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Detalle</p>
      <h2 id="privacidad-lista" className="mt-0.5 text-sm font-semibold">Qué debes saber</h2>
      <PrivacySectionsList />
      <PrivacySectionsFooter />
    </section>
  );
}
