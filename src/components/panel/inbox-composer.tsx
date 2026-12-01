"use client";

import { InboxComposerForm } from "@/components/panel/inbox-composer-form";
import type { InboxComposerProps } from "@/components/panel/inbox-composer-props";
import { InboxComposerWindowBanner } from "@/components/panel/inbox-composer-window-banner";

export type { InboxComposerActionFn, InboxComposerProps } from "@/components/panel/inbox-composer-props";

export function InboxComposer(props: InboxComposerProps) {
  const { withinCustomerWindow, customerWindow, businessPhoneLabel, ...formProps } = props;
  return (
    <footer className="shrink-0 border-t border-line bg-card px-2.5 py-2">
      <InboxComposerWindowBanner
        withinCustomerWindow={withinCustomerWindow}
        customerWindow={customerWindow}
        businessPhoneLabel={businessPhoneLabel}
      />
      <InboxComposerForm withinCustomerWindow={withinCustomerWindow} {...formProps} />
    </footer>
  );
}