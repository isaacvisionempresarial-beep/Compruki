"use client";

import type { FormEvent } from "react";

export function ProductQuestionAskForm({
  question,
  setQuestion,
  setReply,
  canAsk,
  onAsk,
}: {
  question: string;
  setQuestion: (value: string) => void;
  setReply: (value: string | null) => void;
  canAsk: boolean;
  onAsk: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form className="mt-2 space-y-2" onSubmit={onAsk}>
      <label className="block text-xs font-semibold" htmlFor="pregunta">
        Tu pregunta
        <input
          id="pregunta"
          title="Preguntar aquí responde con la ficha. Enviar a la tienda es aparte y no cobra."
          value={question}
          maxLength={200}
          onChange={(event) => {
            setQuestion(event.target.value);
            setReply(null);
          }}
          className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
      </label>
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          disabled={!canAsk}
          title="Preguntar responde con la ficha. No crea pedido ni cobra."
          className="inline-flex h-9 w-full items-center justify-center sm:w-auto sm:min-w-56 rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-55"
        >
          Preguntar
        </button>
      </nav>
    </form>
  );
}
