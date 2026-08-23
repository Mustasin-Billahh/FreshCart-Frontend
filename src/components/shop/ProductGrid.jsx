import { Loader2 } from "lucide-react";
import ProductCard from "../product/ProductCard";

const ProductGrid = ({ products, loading, selectedCategory }) => {
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-green-600" size={32} />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
        <p className="text-sm font-semibold text-gray-400">
          No products found for "{selectedCategory}".
        </p>
      </div>
    );
  }

  return (
    <>
      <h2 className="mb-6 text-lg font-black text-slate-800">
        {selectedCategory === "All"
          ? "🛍️ All Products"
          : `🛒 ${selectedCategory}`}

        <span className="ml-2 text-xs font-normal text-gray-400">
          ({products.length} items)
        </span>
      </h2>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </>
  );
};

export default ProductGrid;