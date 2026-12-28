import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { ENVIRONMENTVARIABLES } from "@/app/env";
import { ProductForm } from "@/components/dashboard/seller";
import type {
  SellerProductDetail,
  SellerProductDetailResponse,
} from "@/components/dashboard/seller/products/details";
import { buttonVariants } from "@/components/ui/button";
import { fetcher } from "@/lib/fetcher";
import { getJwtInServer } from "@/lib/getJwtInServer";
import { cn } from "@/lib/utils";

type EditSellerProductPageProps = {
  params: Promise<{ id: string }>;
};

async function getProductDetails(
  id: string,
): Promise<SellerProductDetail | null> {
  const normalizedId = id.trim();

  if (!normalizedId) {
    return null;
  }

  try {
    const token = await getJwtInServer();
    const url = `${ENVIRONMENTVARIABLES.apiBaseUrl}/api/v1/seller/products/${encodeURIComponent(normalizedId)}`;
    const res = await fetcher(url, token, "GET", undefined, "no-store");

    if (!res.ok) {
      return null;
    }

    const json = (await res
      .json()
      .catch(() => null)) as SellerProductDetailResponse | null;

    if (!json?.success || !json.data) {
      return null;
    }

    return json.data;
  } catch (error) {
    console.error("Failed to fetch seller product details:", error);
    return null;
  }
}

export default async function EditSellerProductPage({
  params,
}: EditSellerProductPageProps) {
  const { id } = await params;
  const product = await getProductDetails(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-1 flex-col p-4 md:p-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
        <Link
          href={`/dashboard/seller/products/details/${encodeURIComponent(product._id)}`}
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "w-fit cursor-pointer",
          )}
        >
          <ArrowLeft data-icon="inline-start" aria-hidden="true" />
          Back to Product Details
        </Link>

        <ProductForm
          mode="update"
          productId={product._id}
          defaultValues={{
            title: product.title,
            category: product.category,
            shortDescription: product.shortDescription,
            fullDescription: product.fullDescription,
            regularPrice: String(product.regularPrice),
            discountPrice:
              product.discountPrice !== null
                ? String(product.discountPrice)
                : "",
            tags: product.tags,
          }}
        />
      </div>
    </div>
  );
}
