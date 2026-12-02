export { isInboxArrivalChimeMuted, setInboxArrivalChimeMuted } from "@/lib/inbox-arrival-chime-mute"; export { unlockInboxArrivalChime, playInboxArrivalChime } from "@/lib/inbox-arrival-chime-play";
import { playInboxArrivalChime } from "@/lib/inbox-arrival-chime-play";
let lastSignalKey = "", lastSignalAt = 0;
export function claimInboxArrivalSignal(key: string) { const now = Date.now(); if (key && key === lastSignalKey && now - lastSignalAt < 4000) return false; lastSignalKey = key; lastSignalAt = now; playInboxArrivalChime(); return true; }
