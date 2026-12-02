export type UseInboxScreenActiveThreadUiCrm = {
  typingAction: (formData: FormData) => void; resolveFollowAction: (formData: FormData) => void; resolvingFollow: boolean;
  createCrmHoy: () => void; createCrmTomorrow: () => void; advanceActiveCrmStage: () => void; markActiveCrmHigh: () => void;
  snoozeActiveCrm: (duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
};
