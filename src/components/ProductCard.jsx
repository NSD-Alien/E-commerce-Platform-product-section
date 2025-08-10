import React from "react";
import { calculateDiscount } from "../utils/helpers";

const ProductCard = ({ product, onView, onAddToCart }) => {
  const discount = calculateDiscount(product.originalPrice, product.price);

  // Handle missing properties gracefully
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="group w-full h-auto min-h-[320px] px-2 pt-2 pb-3 relative rounded-[20px] outline-offset-[-1px] flex flex-col justify-start items-start gap-4 overflow-hidden">
      {/* Image Container */}
      <div className="w-full aspect-[4/5] relative overflow-hidden rounded-2xl shadow-[0px_1px_3px_0px_rgba(234,46,194,0.15),0px_5px_5px_0px_rgba(234,46,194,0.13),0px_12px_7px_0px_rgba(234,46,194,0.08),0px_21px_9px_0px_rgba(234,46,194,0.02),0px_33px_9px_0px_rgba(234,46,194,0.00)]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full rounded-[20px] object-cover transition-transform duration-700 group-hover:scale-110"
          onClick={() => onView(product)}
        />
      </div>

      {/* Content Section */}
      <div className="w-full px-3 flex flex-col justify-start items-start gap-3 flex-1">
        <h3
          className="w-full text-center text-white text-base sm:text-lg font-bold font-['Nexa'] leading-tight line-clamp-2"
          onClick={() => onView(product)}
        >
          {product.name}
        </h3>

        <div className="w-full flex items-center justify-center gap-3">
          <div className="text-white text-lg sm:text-xl font-extrabold font-['Nexa'] leading-tight">
            ${product.price}
          </div>

          {hasDiscount && (
            <div className="font-nexa font-medium text-sm text-gray-400 line-through">
              ${product.originalPrice}
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons (Enhanced hover state) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 sm:gap-4 hidden group-hover:flex opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-90 group-hover:scale-100">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="pointer-events-auto px-8 sm:px-8 py-3 sm:py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-nexa font-bold text-base sm:text-lg leading-none shadow-2xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 border-0"
        >
          Add to Cart
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onView(product);
          }}
          className="pointer-events-auto px-6 sm:px-8 py-3 sm:py-4 rounded-2xl border-2 border-white text-white font-nexa font-bold text-base sm:text-lg leading-none backdrop-blur-sm bg-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
        >
          View Details
        </button>
      </div>

      {/* Quick View Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" /> */}
    </div>
  );
};

export default ProductCard;
