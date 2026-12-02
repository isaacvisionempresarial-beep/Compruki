let sharedCtx: AudioContext | null = null;

export function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === "undefined") return null;
  return window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext || null;
}

export function ensureSharedAudioContext() {
  const AudioCtx = getAudioContextCtor();
  return AudioCtx ? (sharedCtx ?? (sharedCtx = new AudioCtx())) : null;
}

/** Desbloquea audio tras un gesto del usuario (requerido por el navegador). */
export function unlockInboxArrivalChime() {
  if (typeof window === "undefined") return;
  try { const ctx = ensureSharedAudioContext(); if (ctx?.state === "suspended") void ctx.resume().catch(() => undefined); } catch { /* ignore */ }
}
