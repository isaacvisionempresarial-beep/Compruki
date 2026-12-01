"use client";

import { buildInboxScreenToolbar } from "@/components/panel/build-inbox-screen-layout-toolbar-notices-toolbar";
import type {
  BuildInboxScreenToolbarNoticesInput,
  BuildInboxScreenToolbarNoticesOutput,
} from "@/components/panel/build-inbox-screen-layout-toolbar-notices-types";

export type {
  BuildInboxScreenToolbarNoticesInput,
  BuildInboxScreenToolbarNoticesOutput,
} from "@/components/panel/build-inbox-screen-layout-toolbar-notices-types";

export function buildInboxScreenToolbarNotices({
  roleLabel,
  session,
  navigation,
  activeThread,
}: BuildInboxScreenToolbarNoticesInput): BuildInboxScreenToolbarNoticesOutput {
  const { actions } = session;

  return {
    toolbar: buildInboxScreenToolbar({ roleLabel, session, navigation }),
    notices: {
      feedbackError: activeThread.feedbackError,
      feedbackOk: activeThread.feedbackOk,
      feedbackOkIsWarn: activeThread.feedbackOkIsWarn,
      sendHasError: Boolean(actions.sendState.error),
      sendHasOk: Boolean(actions.sendState.ok),
      queueNotice: session.queueNotice,
      setQueueNotice: session.setQueueNotice,
      arrivalNotice: navigation.arrivalNotice,
      setArrivalNotice: navigation.setArrivalNotice,
      setFilter: session.setFilter,
      openConversation: navigation.openConversation,
    },
  };
}
