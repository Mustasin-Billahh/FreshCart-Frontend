import { useEffect, useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const { addToCart } = useContext(CartContext);

useEffect(() => {
        fetch("http://localhost:6500/api/products")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch products");
                }
                return res.json();
            })
            .then((response) => {
                // Debugging logs
                console.log("Full Response:", response);
                console.log("Products Array:", response.data);

                // Set only the array of products in state
                setProducts(response.data);
                setIsLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching products:", err);
                setError(err.message);
                setIsLoading(false);
            });
    }, []);

    return (
        <div className="container mx-auto px-4 py-10">
            {/* Header Section */}
            <div className="mb-10 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
                    Fresh From Our <span className="text-green-600">Farms</span>
                </h2>
                <p className="text-gray-500 text-lg max-w-2xl font-medium">
                    Explore our wide selection of organic vegetables, fresh fruits, and premium groceries delivered straight to your doorstep.
                </p>
                <div className="w-20 h-1.5 bg-orange-500 mt-4 rounded-full mx-auto md:mx-0"></div>
            </div>

            {/* Conditional Rendering for Loading, Error, and Empty States */}
            {isLoading && (
                <div className="text-center text-green-600 font-bold py-10">
                    Loading products...
                </div>
            )}

            {error && (
                <div className="text-center text-red-500 font-bold py-10">
                    Something went wrong: {error}
                </div>
            )}

            {!isLoading && !error && products.length === 0 && (
                <div className="text-center text-gray-500 font-bold py-10">
                    No products found at the moment. Please check back later!
                </div>
            )}

            {/* Products Grid */}
            {!isLoading && !error && products.length > 0 && (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.slice(0, 8).map((product) => {
            const discountPercent =
                product.discountPrice && product.price
                    ? Math.round(
                          ((product.price - product.discountPrice) /
                              product.price) *
                              100
                      )
                    : 0;

            return (
                <div
                    key={product._id}
                    className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                    {/* Image Section */}
                    <Link
                        to={`/product/${product._id}`}
                        className="relative block bg-gray-50 h-56 overflow-hidden"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Discount Badge */}
                        {discountPercent > 0 && (
                            <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                                {discountPercent}% OFF
                            </span>
                        )}
                    </Link>

                    {/* Product Information */}
                    <div className="p-4">
                        {/* Category */}
                        <p className="text-xs font-medium text-gray-400 mb-1">
                            {product.category}
                        </p>

                        {/* Product Name */}
                        <Link to={`/product/${product._id}`}>
                            <h3 className="text-lg font-bold text-gray-800 hover:text-green-600 transition-colors line-clamp-1">
                                {product.name}
                            </h3>
                        </Link>

                        {/* Rating + Unit */}
                        <div className="flex items-center gap-2 mt-2 text-sm">
                            <span className="flex items-center gap-1 text-gray-700 font-medium">
                                <span className="text-yellow-500">★</span>
                                {product.rating || "0.0"}
                            </span>

                            <span className="text-gray-300">·</span>

                            <span className="text-gray-500">
                                {product.stock > 0
                                    ? `1 ${product.unit}`
                                    : "Out of stock"}
                            </span>
                        </div>

                        {/* Price + Cart */}
                        <div className="flex items-center justify-between mt-5">
                            <div>
                                {product.discountPrice ? (
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl font-extrabold text-gray-900">
                                            ৳{product.discountPrice}
                                        </span>

                                        <span className="text-sm text-gray-400 line-through">
                                            ৳{product.price}
                                        </span>
                                    </div>
                                ) : (
                                    <span className="text-xl font-extrabold text-gray-900">
                                        ৳{product.price}
                                    </span>
                                )}
                            </div>

                            <button
                                onClick={() => addToCart(product, 1)}
                                disabled={product.stock <= 0}
                                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-bold transition-all active:scale-95 ${
                                    product.stock > 0
                                        ? "bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow-md"
                                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                                }`}
                            >
                                <span className="text-base">+</span>
                                Cart
                            </button>
                        </div>
                    </div>
                </div>
            );
        })}
    </div>
)}

            {/* Load All Button */}
            {!isLoading && !error && products.length > 0 && (
                <div className="flex my-8 justify-center">
                    <Link to="/shop">
                        <button className="px-6 py-2.5 border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-lg font-bold text-sm transition-all shadow-sm active:scale-95 cursor-pointer">
                            Load All Products
                        </button>
                    </Link>
                </div>
            )}
        </div>
    );
};

export default Products;