export const ROUTE_PLAN_CONTENT = {
  explore: true,
  margin: false,
  content: true,
  inbox: false,
  crm: true,
  orders: false,
  questions: false,
  sku: "CAM-BAS-01",
  order: "",
  focus: "Quiere copy y shortlist Dropi con OpenAI",
};

export const ROUTE_PLAN_CONTENT_EXPECTED = {
  wantsExplore: true,
  wantsMargin: false,
  wantsContent: true,
  wantsInbox: false,
  wantsCrm: true,
  wantsOrders: false,
  wantsQuestions: false,
  sku: "CAM-BAS-01",
  orderNumber: "",
  focus: "Quiere copy y shortlist con",
};

export const ROUTE_PLAN_SKU_FALLBACK = {
  explore: true,
  margin: true,
  content: false,
  inbox: false,
  crm: false,
  orders: false,
  questions: false,
  sku: "",
  order: "",
  focus: "Revisa precio",
};
