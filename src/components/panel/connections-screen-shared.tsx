import type { DropiAdvertisement, DropiProbe } from "@/server/dropi-read";
import type { ProbeOpenAIState } from "@/server/openai-actions";

export const probeInitial: DropiProbe | null = null;
export const advertisementInitial: DropiAdvertisement | null = null;
export const openaiInitial: ProbeOpenAIState = { error: null, result: null };

export const capabilityGrid = "md:grid-cols-[minmax(0,1fr)_7.5rem_minmax(0,1.4fr)]";