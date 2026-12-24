export default async function ExploreProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Details UI intentionally left out for now; only the dynamic param is read.
  return <div hidden data-product-id={id} />;
}
