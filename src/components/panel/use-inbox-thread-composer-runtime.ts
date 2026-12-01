"use client";

import type { Dispatch, RefObject, SetStateAction } from "react";
import { useInboxThreadComposerEffects } from "@/components/panel/use-inbox-thread-composer-effects";
import { useInboxThreadComposerTyping } from "@/components/panel/use-inbox-thread-composer-typing";
import type { UseInboxThreadComposerInput } from "@/components/panel/use-inbox-thread-composer-types";

type RuntimeArgs = Pick<UseInboxThreadComposerInput, "activeId" | "sendState" | "draftState" | "typingAction"> & {
  composerKey: number;
  setComposerKey: Dispatch<SetStateAction<number>>;
  setDraft: Dispatch<SetStateAction<string>>;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  withinCustomerWindow: boolean;
};

export function useInboxThreadComposerRuntime(args: RuntimeArgs) {
  useInboxThreadComposerEffects({
    sendState: args.sendState,
    draftState: args.draftState,
    activeId: args.activeId,
    composerKey: args.composerKey,
    setComposerKey: args.setComposerKey,
    setDraft: args.setDraft,
    composerRef: args.composerRef,
    withinCustomerWindow: args.withinCustomerWindow,
  });
  return useInboxThreadComposerTyping(args.activeId, args.withinCustomerWindow, args.typingAction);
}