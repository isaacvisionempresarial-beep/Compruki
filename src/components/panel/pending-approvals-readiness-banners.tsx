import Link from "next/link";

export function PendingApprovalsReadinessBanners({
  productQuestionsReady,
  followupsReady,
}: {
  productQuestionsReady: boolean;
  followupsReady: boolean;
}) {
  return (
    <>
      {!productQuestionsReady ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" role="status">
          <p className="text-[10px] font-bold tracking-[0.08em] text-coral uppercase">Falta</p>
          <p className="mt-0.5 text-sm font-medium text-coral">
            Falta la tabla product_questions. Ejecuta supabase/migrations/012_product_questions.sql. Sin ella el handoff de
            la ficha falla y aquí no aparecen preguntas.
          </p>
          <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <Link
              href="/panel/ajustes"
              className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            >
              Ver Configuración
            </Link>
          </nav>
        </div>
      ) : null}

      {!followupsReady ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3" role="status">
          <p className="text-[10px] font-bold tracking-[0.08em] text-coral uppercase">Falta</p>
          <p className="mt-0.5 text-sm font-medium text-coral">
            Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql. Sin ella no entran seguimientos CRM a
            esta bandeja.
          </p>
        </div>
      ) : null}
    </>
  );
}
