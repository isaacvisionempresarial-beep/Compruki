import { MetaApiError, type MetaJson } from "@/server/whatsapp/meta-client-types";
import { formatMetaReject } from "@/server/whatsapp/meta-client-request-errors";

export function throwMetaReject(response: Response, data: MetaJson): never {
  const status = response.status >= 400 && response.status < 500 ? 422 : 502, metaCode = typeof data.error?.code === "number" ? data.error.code : null;
  throw new MetaApiError(status, formatMetaReject(data.error), metaCode);
}
