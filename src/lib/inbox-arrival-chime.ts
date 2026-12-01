export {
  isInboxArrivalChimeMuted,
  setInboxArrivalChimeMuted,
} from "@/lib/inbox-arrival-chime-mute";
export {
  unlockInboxArrivalChime,
  playInboxArrivalChime,
} from "@/lib/inbox-arrival-chime-play";

import { playInboxArrivalChime } from "@/lib/inbox-arrival-chime-play";

let lastSignalKey = "";
let lastSignalAt = 0;

/**
 * Evita doble pitido si Inbox y el monitor del panel detectan el mismo aviso.
 * Devuelve true si este caller debe mostrar toast/chime.
 */
export function claimInboxArrivalSignal(key: string) {
  const now = Date.now();
  if (key && key === lastSignalKey && now - lastSignalAt < 4_000) return false;
  lastSignalKey = key;
  lastSignalAt = now;
  playInboxArrivalChime();
  return true;
}
