import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { getProductById } from "../../services/productService";
import useCart from "../../hooks/useCart";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const data = await getProductById(id);
        setProduct(data.data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
        setError("Product could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const increaseQuantity = () => {
    if (product?.stock && quantity < product.stock) {
      setQuantity((current) => current + 1);
    }
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleAddToCart = () => {
    if (product?.stock > 0) {
      addToCart(product, quantity);
    }
  };

  if (loading) {
    return (
      <main className="min-h-[70vh] bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-green-600"></div>
          <p className="text-sm font-medium text-gray-500">
            Loading product...
          </p>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-[70vh] bg-gray-50 flex flex-col items-center justify-center px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm border border-gray-100">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
            !
          </div>

          <h2 className="text-xl font-bold text-gray-900">
            Product Not Found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {error || "This product may have been removed or is unavailable."}
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex items-center rounded-lg bg-green-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const discountPercent =
    product.discountPrice && product.price
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : 0;

  const currentPrice = product.discountPrice || product.price;
  const isOutOfStock = product.stock <= 0;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:py-12">

        {/* Back / Breadcrumb */}
        <div className="mb-7 flex items-center gap-2 text-sm">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 font-semibold text-gray-500 transition hover:text-green-600"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <span className="text-gray-300">/</span>

          <Link
            to="/shop"
            className="text-gray-500 transition hover:text-green-600"
          >
            Shop
          </Link>

          <span className="text-gray-300">/</span>

          <span className="max-w-32 truncate text-gray-400">
            {product.name}
          </span>
        </div>

        {/* Main Product Card */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

          <div className="grid md:grid-cols-2">

            {/* ================= IMAGE ================= */}
            <div className="relative flex min-h-[420px] items-center justify-center bg-gray-50 p-8 md:min-h-[560px] md:p-12">

              {/* Discount Badge */}
              {discountPercent > 0 && (
                <span className="absolute left-6 top-6 z-10 rounded-full bg-orange-500 px-4 py-2 text-xs font-extrabold text-white shadow-sm">
                  {discountPercent}% OFF
                </span>
              )}

              {/* Stock Badge */}
              <span
                className={`absolute right-6 top-6 z-10 rounded-full px-4 py-2 text-xs font-bold ${
                  isOutOfStock
                    ? "bg-red-50 text-red-600"
                    : "bg-green-50 text-green-700"
                }`}
              >
                {isOutOfStock
                  ? "Out of Stock"
                  : `${product.stock} available`}
              </span>

              <img
                src={product.image}
                alt={product.name}
                className="h-full max-h-[460px] w-full object-contain transition duration-500 hover:scale-105"
              />
            </div>

            {/* ================= PRODUCT INFO ================= */}
            <div className="flex flex-col p-6 md:p-10 lg:p-12">

              {/* Category */}
              <div className="mb-4">
                <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                  {product.category}
                </span>
              </div>

              {/* Product Name */}
              <h1 className="text-3xl font-black tracking-tight text-gray-900 md:text-4xl">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="mt-4 flex items-center gap-3">
                <div className="flex items-center gap-1 rounded-lg bg-yellow-50 px-2.5 py-1.5">
                  <Star
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <span className="text-sm font-bold text-gray-800">
                    {product.rating || "0.0"}
                  </span>
                </div>

                <span className="text-gray-300">•</span>

                <span className="text-sm text-gray-500">
                  1 {product.unit || "unit"}
                </span>
              </div>

              {/* Price */}
              <div className="mt-7 border-y border-gray-100 py-6">
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-black tracking-tight text-gray-900">
                    ৳{currentPrice}
                  </span>

                  {product.discountPrice && (
                    <span className="mb-1 text-lg font-medium text-gray-400 line-through">
                      ৳{product.price}
                    </span>
                  )}
                </div>

                {discountPercent > 0 && (
                  <p className="mt-1 text-sm font-semibold text-green-600">
                    You save ৳
                    {product.price - product.discountPrice}
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="mt-6">
                <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-gray-900">
                  About this product
                </h2>

                <p className="text-sm leading-7 text-gray-500 md:text-base">
                  {product.description ||
                    "Fresh and quality products carefully selected for your everyday needs."}
                </p>
              </div>

              {/* Quantity */}
              <div className="mt-7">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-bold text-gray-800">
                    Quantity
                  </p>

                  {product.stock > 0 && (
                    <span className="text-xs text-gray-400">
                      {product.stock} available
                    </span>
                  )}
                </div>

                <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-200 bg-white">
                  <button
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1 || isOutOfStock}
                    className="flex h-11 w-11 items-center justify-center text-gray-500 transition hover:bg-gray-50 hover:text-green-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus size={17} />
                  </button>

                  <span className="flex h-11 w-12 items-center justify-center border-x border-gray-200 text-sm font-bold text-gray-800">
                    {quantity}
                  </span>

                  <button
                    onClick={increaseQuantity}
                    disabled={
                      isOutOfStock ||
                      quantity >= product.stock
                    }
                    className="flex h-11 w-11 items-center justify-center text-gray-500 transition hover:bg-gray-50 hover:text-green-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus size={17} />
                  </button>
                </div>
              </div>

              {/* Add To Cart */}
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-all active:scale-[0.98] ${
                  isOutOfStock
                    ? "cursor-not-allowed bg-gray-200 text-gray-400"
                    : "bg-green-600 text-white shadow-sm hover:bg-green-700 hover:shadow-lg"
                }`}
              >
                <ShoppingCart size={19} />

                {isOutOfStock
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>

              {/* Small Benefits */}
              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-gray-100 pt-6">

                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                    <Truck size={18} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      Fast Delivery
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Delivered to your door
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                    <ShieldCheck size={18} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      Secure Shopping
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Safe & reliable checkout
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* ================= EXTRA INFORMATION ================= */}
          <div className="grid border-t border-gray-100 bg-gray-50/60 sm:grid-cols-3">

            <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:border-b-0 sm:border-r">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                <Check size={18} />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Product Unit
                </p>
                <p className="text-sm font-bold text-gray-800">
                  {product.unit || "Per unit"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:border-b-0 sm:border-r">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                <Check size={18} />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Availability
                </p>
                <p className="text-sm font-bold text-gray-800">
                  {isOutOfStock ? "Currently unavailable" : "In stock"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                <Star size={18} />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Customer Rating
                </p>
                <p className="text-sm font-bold text-gray-800">
                  {product.rating || "0.0"} / 5.0
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Vendor Information */}
        {product.vendorName && (
          <div className="mt-5 rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm">
            <p className="text-xs text-gray-400">
              Sold by
            </p>

            <p className="mt-1 text-sm font-bold text-gray-800">
              {product.vendorName}
            </p>
          </div>
        )}

      </div>
    </main>
  );
};

export default ProductDetails;