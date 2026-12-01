export const formatCases = [
  { name: "deja solo prosa cuando no hay P/R", input: "Material: metal y tela.", expected: { prose: "Material: metal y tela.", pairs: [] } },
  {
    name: "separa prosa y pares P/R",
    input: "Material: metal.\nP: ¿Incluye cable?\nR: Sí, incluye cable.\nGarantía 30 días.",
    expected: { prose: "Material: metal.\nGarantía 30 días.", pairs: [{ question: "¿Incluye cable?", answer: "Sí, incluye cable." }] },
  },
  { name: "ignora P: huérfano sin R:", input: "P: ¿Sin respuesta?\nMaterial: metal.", expected: { prose: "¿Sin respuesta?\nMaterial: metal.", pairs: [] } },
];
