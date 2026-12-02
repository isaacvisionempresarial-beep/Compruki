import type { Dispatch, SetStateAction } from "react";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export type InboxThreadMessageMediaProps = { msg: InboxMessage; brokenMediaIds: Record<string, true>; setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>> };
