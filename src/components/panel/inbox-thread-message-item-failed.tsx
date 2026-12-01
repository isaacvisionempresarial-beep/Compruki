import { cx } from "@/lib/cx";
import { InboxThreadMessageBubble } from "@/components/panel/inbox-thread-message-bubble";
import { InboxThreadMessageItemRetry } from "@/components/panel/inbox-thread-message-item-retry";
import type { InboxThreadMessageItemProps } from "@/components/panel/inbox-thread-message-item-props";

type FailedProps = Pick<
  InboxThreadMessageItemProps,
  | "msg"
  | "brokenMediaIds"
  | "setBrokenMediaIds"
  | "copyMessageBody"
  | "copiedMsgId"
  | "deliveryMark"
  | "withinCustomerWindow"
  | "setDraft"
  | "composerRef"
>;

export function InboxThreadMessageItemFailed(props: FailedProps) {
  const bubble = (
    <InboxThreadMessageBubble
      msg={props.msg}
      brokenMediaIds={props.brokenMediaIds}
      setBrokenMediaIds={props.setBrokenMediaIds}
      copyMessageBody={props.copyMessageBody}
      copiedMsgId={props.copiedMsgId}
      deliveryMark={props.deliveryMark}
    />
  );
  return (
    <div className={cx("ml-auto flex max-w-[min(88%,26rem)] flex-col items-end gap-1")}>
      {bubble}
      <InboxThreadMessageItemRetry
        msg={props.msg}
        withinCustomerWindow={props.withinCustomerWindow}
        setDraft={props.setDraft}
        composerRef={props.composerRef}
      />
    </div>
  );
}