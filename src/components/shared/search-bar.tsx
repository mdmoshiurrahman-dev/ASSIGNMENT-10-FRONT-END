export default function ReusableSearchBar() {
  return (
    <div className="input-group w-full">
      <input
        type="text"
        placeholder="Search products..."
        className="border p-2 rounded w-full"
      />
    </div>
  );
}