export type CatalogRowDrift = Map<
  string,
  {
    note: string;
    plan: string;
    preview: string;
    outside: string;
    numbers: string[];
    pending: string[];
    cancel: string[];
    incidence: string[];
    returned: string[];
  }
>;