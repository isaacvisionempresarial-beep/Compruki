import { Wordmark } from "@/components/brand/wordmark";
import { StatusPageActionControl } from "@/components/status-page-action";
import type { StatusPageProps } from "@/components/status-page-types";

export { ErrorDigest } from "@/components/status-page-error";

export function StatusPage({
  eyebrow,
  title,
  body,
  actions,
  asideTitle = "Qué puedes hacer",
  asideItems,
  showBrand = false,
}: StatusPageProps) {
  return (
    <div className={showBrand ? "mx-auto max-w-6xl px-4 py-4" : undefined}>
      {showBrand ? (
        <div className="mb-4">
          <Wordmark />
        </div>
      ) : null}
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{eyebrow}</p>
      <h1 className="mt-1 text-[24px] leading-7 font-extrabold tracking-tight">{title}</h1>
      <p className="mt-1.5 max-w-2xl text-sm leading-5 text-muted">{body}</p>

      <section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="status-guia">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Guía</p>
        <h2 id="status-guia" className="mt-0.5 text-sm font-semibold">{asideTitle}</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {asideItems.map((item) => (
            <li key={item.label}>
              <span className="font-semibold text-sm">{item.label}</span>
              <span className="mt-0.5 block text-xs leading-5 text-muted">{item.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="elevate-1 mt-3 space-y-2 rounded-[14px] border border-line bg-card px-3 py-3">
        {actions.some((action) => action.primary) ? (
          <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
            {actions.filter((action) => action.primary).map((action) => (
              <StatusPageActionControl key={action.label} action={action} />
            ))}
          </nav>
        ) : null}
        {actions.some((action) => !action.primary) ? (
          <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            {actions.filter((action) => !action.primary).map((action) => (
              <StatusPageActionControl key={action.label} action={action} />
            ))}
          </nav>
        ) : null}
      </div>
    </div>
  );
}
