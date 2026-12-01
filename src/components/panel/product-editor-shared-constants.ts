import type { ProductLifecycleState } from "@/server/catalog-actions";

export const lifecycleInitial: ProductLifecycleState = { error: null, message: null };

export const inputClass =
  "h-8 w-full rounded-[8px] border border-line bg-canvas px-2 text-[12px] text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";
