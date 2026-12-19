export default function ProductCard({ product }: { product: any }) {
  return (
    <div className="border p-4 rounded hover:bg-muted transition">
      <h3 className="font-bold">{product.name}</h3>
      <p className="text-gray-600">{product.price}</p>
    </div>
  );
}