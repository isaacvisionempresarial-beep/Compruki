import { StatusPageActions } from "@/components/status-page-actions";
import { StatusPageAside } from "@/components/status-page-aside";
import { StatusPageHead } from "@/components/status-page-head";
import type { StatusPageProps } from "@/components/status-page-types";

export { ErrorDigest } from "@/components/status-page-error";

export function StatusPage({ eyebrow, title, body, actions, asideTitle = "Qué puedes hacer", asideItems, showBrand = false }: StatusPageProps) {
  return (
    <div className={showBrand ? "mx-auto max-w-6xl px-4 py-4" : undefined}>
      <StatusPageHead eyebrow={eyebrow} title={title} body={body} showBrand={showBrand} />

      <StatusPageAside title={asideTitle} items={asideItems} />

      <StatusPageActions actions={actions} />
    </div>
  );
}
