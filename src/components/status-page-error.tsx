import { safeFailureCode } from "@/lib/failure-copy";

export function ErrorDigest({ digest }: { digest?: string }) {
  const code = safeFailureCode(digest);
  if (!code) return null;
  return <p className="mt-3 text-xs leading-5 text-muted">Código de referencia: {code}</p>;
}
