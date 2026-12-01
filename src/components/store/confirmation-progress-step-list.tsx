import type { customerSteps } from "@/lib/store-order";

const STEP_WORD = { hecho: "Listo", ahora: "Ahora", despues: "Después" } as const;

export function OrderProgressStepList({ steps }: { steps: NonNullable<ReturnType<typeof customerSteps>> }) {
  return (
    <ol className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
      {steps.map((step) => (
        <li key={step.label} aria-current={step.state === "ahora" ? "step" : undefined}
          className={`rounded-[10px] border px-2 py-1.5 text-center ${step.state === "ahora" ? "border-accent/40 bg-accent/10" : step.state === "hecho" ? "border-line bg-canvas" : "border-transparent bg-subtle/60"}`}>
          <span className={`block text-[10px] font-bold tracking-[0.06em] uppercase ${step.state === "despues" ? "text-muted" : "text-accent-strong"}`}>{STEP_WORD[step.state]}</span>
          <span className={`mt-0.5 block text-xs leading-4 ${step.state === "despues" ? "text-muted" : "font-semibold"}`}>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}
