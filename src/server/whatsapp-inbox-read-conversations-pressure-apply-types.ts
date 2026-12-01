export type PressureQuery<T> = {
  eq: (col: string, val: unknown) => T;
  neq: (col: string, val: unknown) => T;
  gt: (col: string, val: unknown) => T;
  lt: (col: string, val: unknown) => T;
  or: (expr: string) => T;
};
