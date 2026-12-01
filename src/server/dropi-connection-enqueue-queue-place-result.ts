import type { DropiEnqueueState } from "@/lib/dropi-provider";

export function dropiQueuePlaceResult(alreadyQueued: boolean): {
  alreadyQueued: boolean;
  state: DropiEnqueueState;
} {
  return {
    alreadyQueued,
    state: {
      error: null,
      message: alreadyQueued
        ? "Ya estaba en la cola. No se creó otra. No se envió a Dropi y el total guardado no cambió."
        : "Quedó en la cola, bloqueado. Dropi no está conectado: no se creó una orden allá y el total guardado no cambió.",
    },
  };
}
