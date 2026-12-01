import { FAILURE_COPY } from "@/lib/failure-copy-data";
import type { FailureScope } from "@/lib/failure-copy-types";

export type { FailureLink, FailureScope } from "@/lib/failure-copy-types";

export function failureCopy(scope: FailureScope) {
  return FAILURE_COPY[scope];
}

/** Solo un código opaco. Nunca el mensaje, una clave ni una URL. */
export function safeFailureCode(digest: string | undefined) {
  if (!digest || !/^[A-Za-z0-9_-]{6,40}$/.test(digest)) return "";
  return digest;
}

export function failureBody(scope: FailureScope, digest?: string) {
  const code = safeFailureCode(digest);
  const body = failureCopy(scope).body;
  return code ? `${body} Código ${code}.` : body;
}
