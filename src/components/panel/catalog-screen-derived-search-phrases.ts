export function catalogOpenQuestionSearchPhrase(openCount: number): string {
  if (openCount <= 0) return "";
  return openCount === 1 ? "1 pregunta abierta" : `${openCount} preguntas abiertas`;
}