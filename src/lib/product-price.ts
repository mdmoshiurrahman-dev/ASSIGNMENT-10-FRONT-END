type ProductPriceFields = {
  regularPrice: number;
  discountPrice: number | null;
};

export function getEffectivePrice(product: ProductPriceFields) {
  return product?.regularPrice - (product?.discountPrice ?? 0);
}
