export type SaasGuideSource = "plantilla" | "openai";

export type OnboardingProgress = {
  tenantLabel: string;
  publishedProducts: number;
  availableProducts: number;
  openOrders: number;
  pendingApprovals: number;
  openaiConnected: boolean;
  openaiKeyPresent: boolean;
  dropiConnected: false;
  planLabel: string;
  planLimits: string[];
};

export type SaasGuide = {
  progress: OnboardingProgress;
  scoreLabel: string;
  steps: string[];
  nextFocus: string;
  supportNote: string;
  via: SaasGuideSource;
  costEstimateCop: number;
};

let guideCache: SaasGuide | null = null;

export function rememberSaasGuide(guide: SaasGuide) {
  guideCache = guide;
}

export function getSaasGuidePreview(): SaasGuide | null {
  return guideCache;
}

/** Solo tests. */
export function clearSaasGuideCache() {
  guideCache = null;
}