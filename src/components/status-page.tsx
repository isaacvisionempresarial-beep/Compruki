import { Wordmark } from "@/components/brand/wordmark";
import { StatusPageActions } from "@/components/status-page-actions";
import { StatusPageAside } from "@/components/status-page-aside";
import type { StatusPageProps } from "@/components/status-page-types";

export { ErrorDigest } from "@/components/status-page-error";

export function StatusPage({
  eyebrow, title, body, actions, asideTitle = "Qué puedes hacer", asideItems, showBrand = false,
}: StatusPageProps) {
  return (
    <div className={showBrand ? "mx-auto max-w-6xl px-4 py-4" : undefined}>
      {showBrand ? <div className="mb-4"><Wordmark /></div> : null}
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{eyebrow}</p>
      <h1 className="mt-1 text-[24px] leading-7 font-extrabold tracking-tight">{title}</h1>
      <p className="mt-1.5 max-w-2xl text-sm leading-5 text-muted">{body}</p>

      <StatusPageAside title={asideTitle} items={asideItems} />

      <StatusPageActions actions={actions} />
    </div>
  );
}
