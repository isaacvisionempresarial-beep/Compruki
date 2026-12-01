import { type Dispatch, type RefObject, type SetStateAction } from "react";

export type InboxComposerDraftProps = {
  activeId: string;
  composerKey: number;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  draft: string;
  setDraft: Dispatch<SetStateAction<string>>;
  withinCustomerWindow: boolean;
  maybeSignalTyping: () => void;
  sending: boolean;
};