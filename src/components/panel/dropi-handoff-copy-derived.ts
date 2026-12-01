import { dropiHandoffText, type StoreOrder } from "@/lib/store-order";

export function copyDropiHandoffText(
  order: StoreOrder,
  onOk: () => void,
  onFail: () => void,
) {
  const text = dropiHandoffText(order);
  const node = document.getElementById(`dropi-texto-${order.id}`);
  if (!(node instanceof HTMLTextAreaElement)) return;
  node.focus();
  node.select();
  let copiedByCommand = false;
  try {
    copiedByCommand = document.execCommand("copy");
  } catch {
    copiedByCommand = false;
  }
  if (copiedByCommand) {
    onOk();
    return;
  }
  void navigator.clipboard.writeText(text).then(onOk, onFail);
}