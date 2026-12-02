import { HOW_STEPS } from "@/components/store/store-home-shared";

export function StoreHomeHowToSteps() {
  return (
    <ol className="space-y-0 divide-y divide-line px-3.5 py-1">
      {HOW_STEPS.map((item) => <li key={item.step} className="flex gap-2.5 py-2.5">
        <span className="store-display grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-accent-tint text-xs font-extrabold text-accent-strong">{item.step}</span>
        <span className="min-w-0"><span className="block text-sm font-bold text-ink">{item.title}</span><span className="mt-0.5 block text-[11px] leading-4 text-muted">{item.text}</span></span></li>)}
    </ol>
  );
}
