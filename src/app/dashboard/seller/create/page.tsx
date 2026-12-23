import {  ProductForm } from "@/components/dashboard/seller";

export default function SellerCreateProductPage() {
  return (
    <div className="flex-1 p-4 md:p-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col">
        <ProductForm mode="create" />
      </div>
    </div>
  );
}
