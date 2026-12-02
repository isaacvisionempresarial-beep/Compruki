import { OrdersScreenIntro, OrdersScreenPeriod } from "@/components/panel/orders-screen-period";
import { OrdersScreenTitleBlock } from "@/components/panel/orders-screen-intro";
import { OrdersScreenBody } from "@/components/panel/orders-screen-body";
import type { OrdersScreenBodyProps } from "@/components/panel/orders-screen-body-props";

export function OrdersScreenContent({ today, ...body }: OrdersScreenBodyProps & { today: string }) {
  const { orders, screen } = body;
  return (
    <div className="mx-auto max-w-[1600px] pb-8"><OrdersScreenTitleBlock /><OrdersScreenIntro span={screen.span} basis={screen.basis} /><OrdersScreenPeriod orders={orders} today={today} span={screen.span} setSpan={screen.setSpan} basis={screen.basis} setBasis={screen.setBasis} />
      <OrdersScreenBody {...body} />
    </div>
  );
}
