type AdminProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminProductDetailsPage({
  params,
}: AdminProductDetailsPageProps) {
  const { id } = await params;

  // Route scaffold only. Product review UI and actions will be added later.
  return <div hidden data-product-id={id} />;
}
