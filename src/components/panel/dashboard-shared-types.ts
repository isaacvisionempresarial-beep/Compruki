export type AgentPendingSummary = {
  total: number;
  pedidos: number;
  borradores: number;
  preguntas: number;
  seguimientos: number;
  preview: Array<{
    id: string;
    kind: "pedido" | "borrador" | "pregunta" | "seguimiento";
    label: string;
    detail: string;
    href: string;
  }>;
};

export type AgentHomeBriefView = {
  openaiConnected: boolean;
  periodLabel: string;
  monthRuns: number;
  monthCostEstimateCop: number;
};

export type DashboardOpsCard = {
  label: string;
  value: number;
  href: string;
  tone: "ok" | "warn" | "danger";
};