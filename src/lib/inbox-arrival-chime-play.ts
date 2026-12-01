import { isInboxArrivalChimeMuted } from "@/lib/inbox-arrival-chime-mute";
import { ensureSharedAudioContext, unlockInboxArrivalChime } from "@/lib/inbox-arrival-chime-play-ctx";

export { unlockInboxArrivalChime };

/** Pitido suave al llegar un mensaje (sin archivo de audio). */
export function playInboxArrivalChime() {
  if (typeof window === "undefined") return;
  if (isInboxArrivalChimeMuted()) return;
  try {
    const ctx = ensureSharedAudioContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => undefined);
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.value = 0.07;
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    osc.start(now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.stop(now + 0.2);
  } catch {
    // Autoplay / AudioContext bloqueado: el toast sigue bastando.
  }
}
