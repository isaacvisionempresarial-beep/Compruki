export type StatusPageAction = {
  href?: string;
  label: string;
  title?: string;
  primary?: boolean;
  onClick?: () => void;
};

export type StatusPageProps = {
  eyebrow: string;
  title: string;
  body: string;
  actions: StatusPageAction[];
  asideTitle?: string;
  asideItems: Array<{ label: string; text: string }>;
  showBrand?: boolean;
  wide?: boolean;
};
