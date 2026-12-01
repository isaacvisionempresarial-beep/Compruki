"use client";

import type { Dispatch, SetStateAction } from "react";
import { AnswersBuyerPreview, Field, inputClass } from "@/components/panel/product-editor-shared";

export function ProductEditorProductFieldsCopyAnswers({
  answers,
  setAnswers,
}: {
  answers: string;
  setAnswers: Dispatch<SetStateAction<string>>;
}) {
  return (
    <details className="mt-2 rounded-[8px] border border-line bg-canvas px-2.5 py-1.5">
      <summary className="cursor-pointer text-[11px] font-semibold text-ink">Respuestas para comprador / bot</summary>
      <div className="mt-1.5 pb-1">
        <Field label="P: pregunta · R: respuesta" htmlFor="answers">
          <textarea
            id="answers"
            name="answers"
            rows={3}
            value={answers}
            maxLength={2000}
            className={`${inputClass} h-auto min-h-[4rem] py-1.5`}
            onChange={(event) => setAnswers(event.target.value)}
          />
        </Field>
        <AnswersBuyerPreview answers={answers} />
      </div>
    </details>
  );
}
