"use client";
import { StatusPage } from "@/components/status-page";
import { failureBody, failureCopy, type FailureScope } from "@/lib/failure-copy";
import { failureAside } from "@/components/failure-screen-aside";
type Props = { scope: FailureScope; digest?: string; onRetry: () => void; showBrand?: boolean };
export function FailureScreen({ scope, digest, onRetry, showBrand = false }: Props) {
  const copy = failureCopy(scope);
  return (
    <StatusPage showBrand={showBrand} wide={scope === "panel"} eyebrow={copy.eyebrow} title={copy.title} body={failureBody(scope, digest)}
      actions={[{ label: "Reintentar", title: copy.retryTitle, onClick: onRetry, primary: true }, ...copy.links]} asideItems={failureAside} />
  );
}
