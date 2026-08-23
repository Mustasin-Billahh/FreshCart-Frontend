import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";

const ProductCard = ({ product }) => {
  const {
    _id,
    name,
    image,
    category,
    rating,
    unit,
    price,
    discountPrice,
  } = product;

  return (
    <Link
      to={`/product/${_id}`}
      className="group flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      {/* Product Image */}
      <div className="mb-3 flex aspect-square w-full items-center justify-center rounded-xl bg-gray-50 p-3">
        <img
          src={image}
          alt={name}
          className="max-h-full max-w-full object-contain transition group-hover:scale-105"
        />
      </div>

      {/* Product Information */}
      <div>
        <span className="text-[10px] font-bold uppercase text-gray-400">
          {category}
        </span>

        <h3 className="mt-0.5 truncate text-sm font-bold text-gray-800">
          {name}
        </h3>

        <div className="mt-1 flex items-center gap-1">
          <Star
            size={10}
            className="fill-amber-400 text-amber-400"
          />

          <span className="text-[10px] font-bold text-gray-600">
            {rating || 4.5}
          </span>

          {unit && (
            <span className="text-[10px] text-gray-400">
              / {unit}
            </span>
          )}
        </div>
      </div>

      {/* Price */}
      <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-3">
        <span className="text-sm font-black text-slate-900">
          ৳{discountPrice || price}
        </span>

        <div className="rounded-xl bg-gray-50 p-2 transition group-hover:bg-green-600 group-hover:text-white">
          <ArrowRight size={14} />
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;