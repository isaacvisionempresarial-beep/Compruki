let sharedCtx: AudioContext | null = null;

type AudioContextCtor = typeof AudioContext;

export function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: AudioContextCtor }).webkitAudioContext ||
    null
  );
}

export function ensureSharedAudioContext() {
  const AudioCtx = getAudioContextCtor();
  if (!AudioCtx) return null;
  if (!sharedCtx) sharedCtx = new AudioCtx();
  return sharedCtx;
}

/** Desbloquea audio tras un gesto del usuario (requerido por el navegador). */
export function unlockInboxArrivalChime() {
  if (typeof window === "undefined") return;
  try {
    const ctx = ensureSharedAudioContext();
    if (ctx?.state === "suspended") {
      void ctx.resume().catch(() => undefined);
    }
  } catch {
    // ignore
  }
}
