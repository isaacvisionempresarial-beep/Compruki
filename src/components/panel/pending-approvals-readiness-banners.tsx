import Link from "next/link";
import { PendingApprovalsReadinessBanner } from "@/components/panel/pending-approvals-readiness-banner";

export function PendingApprovalsReadinessBanners({ productQuestionsReady, followupsReady }: {
  productQuestionsReady: boolean;
  followupsReady: boolean;
}) {
  return (
    <>
      {!productQuestionsReady ? (
        <PendingApprovalsReadinessBanner message="Falta la tabla product_questions. Ejecuta supabase/migrations/012_product_questions.sql. Sin ella el handoff de la ficha falla y aquí no aparecen preguntas.">
          <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <Link
              href="/panel/ajustes"
              className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
            >
              Ver Configuración
            </Link>
          </nav>
        </PendingApprovalsReadinessBanner>
      ) : null}

      {!followupsReady ? (
        <PendingApprovalsReadinessBanner message="Falta followup_tasks. Ejecuta supabase/migrations/013_followup_tasks.sql. Sin ella no entran seguimientos CRM a esta bandeja." />
      ) : null}
    </>
  );
}