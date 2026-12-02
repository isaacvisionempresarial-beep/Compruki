"use client";
import type { FormEvent } from "react";
import { ProductQuestionAskNav } from "@/components/store/product-question-ask-nav";
export function ProductQuestionAskForm({ question, setQuestion, setReply, canAsk, onAsk }: { question: string; setQuestion: (value: string) => void; setReply: (value: string | null) => void; canAsk: boolean; onAsk: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <form className="mt-2 space-y-2" onSubmit={onAsk}>
      <label className="block text-xs font-semibold" htmlFor="pregunta">Tu pregunta
        <input id="pregunta" title="Preguntar aquí responde con la ficha. Enviar a la tienda es aparte y no cobra." value={question} maxLength={200} onChange={(event) => { setQuestion(event.target.value); setReply(null); }}
          className="mt-1.5 h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none" />
      </label>
      <ProductQuestionAskNav canAsk={canAsk} />
    </form>
  );
}
