"use client";

import { InboxScreenLayout } from "@/components/panel/inbox-screen-layout";
import {
  useInboxScreenController,
  type UseInboxScreenControllerInput,
} from "@/components/panel/use-inbox-screen-controller";
import { INBOX_QUICK_REPLIES } from "@/lib/inbox-quick-replies";

export function InboxScreen({
  tableReady,
  quickReplies = INBOX_QUICK_REPLIES,
  ...controllerInput
}: UseInboxScreenControllerInput & { tableReady: boolean }) {
  const layout = useInboxScreenController({ ...controllerInput, quickReplies });

  if (!tableReady) {
    return (
      <div className="mx-auto max-w-[900px] pb-6">
        <h1 className="text-xl font-extrabold tracking-tight">Inbox WhatsApp</h1>
        <p role="status" className="mt-3 rounded-[10px] bg-warning-tint px-3 py-2 text-sm text-warning">
          Falta <code className="text-ink">021_whatsapp_inbox_crm.sql</code> en Supabase.
        </p>
      </div>
    );
  }

  return <InboxScreenLayout {...layout} />;
}
