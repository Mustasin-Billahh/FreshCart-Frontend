import { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";
import CategoryFilter from "../../components/shop/CategoryFilter";
import ProductGrid from "../../components/shop/ProductGrid";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.data || []);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <main className="min-h-screen bg-gray-50/60 px-6 py-8 lg:px-12">
      <div className="mx-auto max-w-[1400px]">

              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Shop Fresh, <span className="text-green-600">Live Better</span>
          </h1>

          <p className="mt-2 text-gray-500">
            Discover fresh groceries and everyday essentials from trusted sellers.
          </p>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {error ? (
          <p className="py-16 text-center text-red-500">
            {error}
          </p>
        ) : (
          <ProductGrid
            products={filteredProducts}
            loading={loading}
            selectedCategory={selectedCategory}
          />
        )}
      </div>
    </main>
  );
};

export default Shop;