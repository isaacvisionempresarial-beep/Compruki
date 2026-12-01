import type { BuildInboxScreenLayoutThreadComposerInput } from "@/components/panel/build-inbox-screen-layout-thread-composer";

export function inboxThreadComposerSessionFields({ session }: Pick<BuildInboxScreenLayoutThreadComposerInput, "session">) {
  const { actions } = session;
  return {
    messages: session.messages,
    sendAction: actions.sendAction,
    sending: actions.sending,
    sendState: actions.sendState,
    draftAction: actions.draftAction,
    drafting: actions.drafting,
  };
}