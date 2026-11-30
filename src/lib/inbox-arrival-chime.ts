const STORAGE_KEY = "compruki.inbox.chimeMuted";

let sharedCtx: AudioContext | null = null;
let lastSignalKey = "";
let lastSignalAt = 0;

type AudioContextCtor = typeof AudioContext;

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: AudioContextCtor }).webkitAudioContext ||
    null
  );
}

export function isInboxArrivalChimeMuted() {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setInboxArrivalChimeMuted(muted: boolean) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, muted ? "1" : "0");
  } catch {
    // private mode / bloqueo de storage
  }
}

/** Desbloquea audio tras un gesto del usuario (requerido por el navegador). */
export function unlockInboxArrivalChime() {
  if (typeof window === "undefined") return;
  const AudioCtx = getAudioContextCtor();
  if (!AudioCtx) return;
  try {
    if (!sharedCtx) sharedCtx = new AudioCtx();
    if (sharedCtx.state === "suspended") {
      void sharedCtx.resume().catch(() => undefined);
    }
  } catch {
    // ignore
  }
}

/** Pitido suave al llegar un mensaje (sin archivo de audio). */
export function playInboxArrivalChime() {
  if (typeof window === "undefined") return;
  if (isInboxArrivalChimeMuted()) return;
  const AudioCtx = getAudioContextCtor();
  if (!AudioCtx) return;
  try {
    if (!sharedCtx) sharedCtx = new AudioCtx();
    const ctx = sharedCtx;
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
