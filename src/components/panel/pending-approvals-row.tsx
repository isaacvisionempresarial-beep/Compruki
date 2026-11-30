import Link from "next/link";
import { QuestionReviewForm } from "@/components/panel/question-review-form";
import { PendingApprovalsDraftForm } from "@/components/panel/pending-approvals-draft-form";
import type { PendingApproval } from "@/server/agent-central";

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

export function PendingApprovalRow({
  item,
  canApproveCatalog,
}: {
  item: PendingApproval;
  canApproveCatalog: boolean;
}) {
  return (
    <li className="elevate-1 rounded-[14px] border border-line bg-card px-4 py-2.5 text-sm">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="rounded-[8px] border border-line px-1.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
          {item.kind}
        </span>
        {item.href ? (
          <Link href={item.href} className="font-semibold text-accent-strong">
            {item.label}
          </Link>
        ) : (
          <span className="font-semibold">{item.label}</span>
        )}
      </div>
      <p className="mt-0.5 text-muted">{item.detail}</p>
      {item.kind === "borrador" && item.preview ? (
        <PendingApprovalsDraftForm
          id={item.id}
          preview={item.preview}
          approveDisabled={Boolean(item.preview.catalogError)}
          canApproveCatalog={canApproveCatalog}
        />
      ) : item.kind === "pregunta" && item.questionPreview ? (
        <QuestionReviewForm id={item.id} preview={item.questionPreview} canApproveCatalog={canApproveCatalog} />
      ) : item.kind === "seguimiento" ? (
        <nav aria-label="Vista" className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
          <Link
            href="/panel/clientes"
            className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle"
          >
            Abrir Clientes
          </Link>
        </nav>
      ) : null}
    </li>
  );
}