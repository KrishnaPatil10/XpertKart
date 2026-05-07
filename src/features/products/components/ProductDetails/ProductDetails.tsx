import type { Product } from "../../types/product";
import { AddToCartButton } from "../AddToCartButton";

export const ProductDetails = ({ product }: { product: Product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-4 flex flex-col h-full">
      {/* Content */}
      <div className="flex-1">
        {/* Image */}
        <div className="h-48 w-full flex items-center justify-center mb-4 overflow-hidden rounded-lg bg-gray-50">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain transition-transform duration-300 ease-in-out hover:scale-110"
          />
        </div>

        <div>
          {/* Category */}
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {product.category}
          </span>

          {/* Title */}
          <h3 className="text-sm font-semibold mt-1 line-clamp-2">
            {product.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>

      {/* Rating at bottom */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">★</span>
          <span>{product.rating.rate}</span>
          <span className="text-gray-400 text-xs">
            ({product.rating.count})
          </span>
        </div>

        <span className="font-semibold text-lg">${product.price}</span>
      </div>

      {/* Button at bottom */}
      <div className="flex justify-center mt-6 pt-4 border-t border-gray-200">
        <AddToCartButton product={product} />
      </div>
    </div>
  );
};
