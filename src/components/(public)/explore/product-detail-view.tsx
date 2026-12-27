import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

import { ReviewSection } from "@/components/dashboard/shared/purchase-detail/review-section";
import type { PurchaseReview } from "@/components/dashboard/shared/purchase-detail/types";
import { Button } from "@/components/ui/button";

import { ProductDetailDescription } from "./product-detail-description";
import { ProductDetailGallery } from "./product-detail-gallery";
import { ProductDetailReviews } from "./product-detail-reviews";
import { ProductDetailSummary } from "./product-detail-summary";
import type {
  ProductDetail,
  ProductDetailReview,
  ProductPaymentStatus,
} from "./product-detail-types";
import { getDiscountPercent } from "./product-detail-utils";

type ProductDetailViewProps = {
  product: ProductDetail;
  reviews: ProductDetailReview[];
  myReview: PurchaseReview | null;
  whiteList: { status: boolean };
  paymentStatus: ProductPaymentStatus;
};

export function ProductDetailView({
  product,
  reviews,
  myReview,
  whiteList,
  paymentStatus,
}: ProductDetailViewProps) {
  const images = [...product.previewImages]
  const discountPercent = getDiscountPercent(product);
  const orderId = paymentStatus.paid ? paymentStatus._id : null;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex min-w-0 items-center gap-2 text-sm text-muted-foreground"
      >
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/explore" />}
          className="-ml-2 gap-1.5 rounded-lg text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" />
          Back to Explore
        </Button>
        <ChevronRight
          className="hidden size-4 shrink-0 text-border sm:block"
          aria-hidden="true"
        />
        <span className="hidden truncate sm:inline">{product.category}</span>
        <ChevronRight
          className="hidden size-4 shrink-0 text-border md:block"
          aria-hidden="true"
        />
        <span
          className="hidden max-w-[320px] truncate font-medium text-foreground md:inline"
          aria-current="page"
        >
          {product.title}
        </span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:items-start lg:gap-x-10 lg:gap-y-8 xl:gap-x-12">
        <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1">
          <ProductDetailGallery
            images={images}
            title={product.title}
            category={product.category}
            discountPercent={discountPercent}
          />
        </div>

        <div className="order-2 lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <div className="lg:sticky lg:top-24">
            <ProductDetailSummary
              whiteList={whiteList}
              paymentStatus={paymentStatus}
              product={product}
              reviews={reviews}
              discountPercent={discountPercent}
            />
          </div>
        </div>

        <div className="order-3 min-w-0 lg:col-start-1 lg:row-start-2">
          <ProductDetailDescription fullDescription={product.fullDescription} />
        </div>

        <div className="order-4 min-w-0 lg:col-start-1 lg:row-start-3">
          <div className="flex flex-col gap-6">
            <ProductDetailReviews reviews={reviews} />
            {orderId ? (
              <ReviewSection
                orderId={orderId}
                productId={product.id}
                review={myReview}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
