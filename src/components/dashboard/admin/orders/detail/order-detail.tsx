import { OrderDetailBuyerCard } from "./order-detail-buyer-card";
import { OrderDetailHeader } from "./order-detail-header";
import { OrderDetailPaymentCard } from "./order-detail-payment-card";
import { OrderDetailPricingCard } from "./order-detail-pricing-card";
import { OrderDetailProductSellerCard } from "./order-detail-product-seller-card";
import type { AdminOrderDetail } from "./types";

type OrderDetailProps = {
  order: AdminOrderDetail;
};

export function OrderDetail({ order }: OrderDetailProps) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-5">
      <OrderDetailHeader order={order} className="min-w-0" />

      <div className="grid min-w-0 gap-5 lg:grid-cols-2 lg:items-start">
        <OrderDetailProductSellerCard
          order={order}
          className="min-w-0 lg:col-start-1 lg:row-start-1"
        />

        <OrderDetailBuyerCard
          buyer={order.buyer}
          phone={order.phone}
          className="min-w-0 lg:col-start-2 lg:row-start-1"
        />

        <OrderDetailPricingCard
          order={order}
          className="min-w-0 lg:col-start-2 lg:row-start-2"
        />

        <OrderDetailPaymentCard
          payment={order.payment}
          className="min-w-0 lg:col-start-1 lg:row-start-2"
        />
      </div>
    </div>
  );
}
