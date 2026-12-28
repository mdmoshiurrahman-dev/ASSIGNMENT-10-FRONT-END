import { SaleDetailBuyerCard } from "./sale-detail-buyer-card";
import { SaleDetailHeader } from "./sale-detail-header";
import { SaleDetailOrderPaymentCard } from "./sale-detail-order-payment-card";
import { SaleDetailPricingCard } from "./sale-detail-pricing-card";
import { SaleDetailProductCard } from "./sale-detail-product-card";
import { SaleDetailSummary } from "./sale-detail-summary";
import type { SellerSaleDetail } from "./types";

type SaleDetailProps = {
  sale: SellerSaleDetail;
};

export function SaleDetail({ sale }: SaleDetailProps) {
  return (
    <div className="flex flex-col gap-5">
      <SaleDetailHeader orderId={sale.orderId} paidAt={sale.paidAt} />

      <SaleDetailSummary pricing={sale.pricing} />

      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        <SaleDetailProductCard product={sale.product} />
        <SaleDetailBuyerCard buyer={sale.buyer} />
        <SaleDetailPricingCard pricing={sale.pricing} />
        <SaleDetailOrderPaymentCard
          orderId={sale.orderId}
          paidAt={sale.paidAt}
          payment={sale.payment}
        />
      </div>
    </div>
  );
}
