import type { FailureScope } from "@/lib/failure-copy-types";
import { APP_FAILURE_COPY, type FailureCopy } from "@/lib/failure-copy-data-app";
import { PANEL_FAILURE_COPY, TIENDA_FAILURE_COPY } from "@/lib/failure-copy-data-main";

export const FAILURE_COPY: Record<FailureScope, FailureCopy> = {
  tienda: TIENDA_FAILURE_COPY,
  panel: PANEL_FAILURE_COPY,
  app: APP_FAILURE_COPY,
};
