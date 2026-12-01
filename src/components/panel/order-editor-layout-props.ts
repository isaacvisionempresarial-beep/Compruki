import type { OrderEditorProps } from "@/components/panel/order-editor-screen-props";

export type OrderEditorLayoutProps = OrderEditorProps & {
  action: (payload: FormData) => void;
  pending: boolean;
  actionError: string | null;
};
