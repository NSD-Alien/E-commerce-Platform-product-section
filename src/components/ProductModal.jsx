import React, { useState } from "react";
import {
  X,
  ShoppingCart,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { calculateDiscount } from "../utils/helpers";

const ProductModal = ({ product, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const discount = calculateDiscount(product.originalPrice, product.price);

  // Mock product images for the carousel
  const productImages = [
    product.image,
    product.image, // In real app, these would be different images
    product.image,
    product.image,
  ];

  // Debug: Log the productImages array
  console.log("ProductModal - productImages:", productImages);
  console.log("ProductModal - productImages length:", productImages.length);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const totalPrice = product.price * quantity;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + productImages.length) % productImages.length
    );
  };

  const handleTouchStart = (e) => {
    if (!e.touches || e.touches.length === 0) return;
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const endX = e.changedTouches && e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const deltaX = endX - touchStartX;
    const swipeThreshold = 40; // px
    if (deltaX > swipeThreshold) {
      prevImage();
    } else if (deltaX < -swipeThreshold) {
      nextImage();
    }
    setTouchStartX(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-3 md:p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-4xl lg:max-w-5xl max-h-[95vh] overflow-y-auto">
        {/* Outer container with generous radius */}
        <div className="rounded-[20px] sm:rounded-[30px] md:rounded-[40px] p-4 sm:p-6 md:p-8 lg:p-10 bg-[#4B3662] shadow-[2px_11px_24px_rgba(0,0,0,0.25)] relative overflow-hidden">
          {/* Big blurred gradient glow */}
          <div className="pointer-events-none absolute -top-32 right-10 w-[300px] sm:w-[500px] md:w-[736px] h-[400px] sm:h-[600px] md:h-[861px] bg-gradient-to-b from-[#8732E366] to-[#14C4FF66] blur-[100px] sm:blur-[150px]" />

          {/* Responsive layout: mobile vertical, tablet horizontal window-like */}
          <div className="flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-32 items-start">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-md grid place-items-center hover:bg-white/10 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Image Section - Responsive sizing for window-like appearance */}
            <div className="relative w-full md:w-1/2 flex justify-center md:justify-start">
              <div
                className="relative w-full max-w-[400px] md:max-w-[450px] lg:max-w-[480px] h-[280px] sm:h-[320px] md:h-[380px] lg:h-[420px] xl:h-[480px] rounded-[20px] sm:rounded-[25px] md:rounded-[30px] overflow-hidden"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <img
                  src={productImages[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                </button>
              </div>

              {/* Dots - centered under the image */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-2 sm:bottom-4 flex items-center gap-2 sm:gap-3 z-10">
                {productImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 border-2 border-white/20 ${
                      index === currentImageIndex
                        ? "bg-[#D9D9D9] scale-110 border-white/40"
                        : "bg-[#7B6198] hover:bg-[#9B81B8] hover:border-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Product Details Section - Window-like layout on tablet */}
            <div className="text-white w-full md:w-1/2 flex flex-col gap-6 sm:gap-8 md:gap-10 min-w-0">
              {/* Top Section */}
              <div className="border-b border-[#7B6198] pb-6 sm:pb-8 md:pb-10 lg:pb-12 flex flex-col gap-6 sm:gap-8">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 max-w-full">
                  {discount > 0 && (
                    <span className="px-2 py-1 sm:px-3 sm:py-1 bg-pink-500/80 rounded-full text-white font-semibold text-xs sm:text-sm whitespace-nowrap">
                      {discount}% OFF
                    </span>
                  )}
                  {product.inStock && (
                    <span className="px-2 py-1 sm:px-3 sm:py-1 rounded-full bg-[#09A45A] font-nexa font-extrabold text-xs sm:text-sm text-white whitespace-nowrap">
                      IN STOCK
                    </span>
                  )}
                </div>

                {/* Product Name */}
                <h1 className="font-nexa font-bold text-white text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] xl:text-[44px] leading-[28px] sm:leading-[32px] md:leading-[36px] lg:leading-[40px] xl:leading-[54px] tracking-[0.5px]">
                  {product.name}
                </h1>

                {/* Pricing */}
                <div className="flex items-end gap-3 sm:gap-4">
                  <span className="font-nexa text-[#FF9923] text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[48px] font-black leading-6 sm:leading-7 md:leading-8">
                    {product.price}$
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="font-nexa text-[#D5BBF2] text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] line-through">
                      {product.originalPrice}$
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Section */}
              <div className="flex flex-col gap-6 sm:gap-8 md:gap-10">
                {/* Quantity Selector + total */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-4 sm:gap-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 w-full sm:w-auto">
                    <span className="font-poppins text-white text-[16px] sm:text-[18px] leading-5">
                      Quantity:
                    </span>
                    <div className="flex items-center gap-3 sm:gap-5 p-2 rounded-[12px] outline outline-[#8732E3] bg-[#331D4A]">
                      <button
                        onClick={decreaseQuantity}
                        className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] rounded-md bg-[#4B3662] grid place-items-center text-white transition-colors hover:bg-[#5a4171]"
                      >
                        <Minus className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                      <span className="font-poppins text-white text-[18px] sm:text-[20px] leading-5 px-2 min-w-[20px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={increaseQuantity}
                        className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] rounded-md bg-[#4B3662] grid place-items-center text-white transition-colors hover:bg-[#5a4171]"
                      >
                        <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="h-[26px] flex items-center self-end sm:self-center">
                    <span className="font-nexa text-[#D5BBF2] text-[20px] sm:text-[22px] md:text-[24px] underline tracking-[0.5px]">
                      {totalPrice}$
                    </span>
                  </div>
                </div>

                {/* CTA row */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
                  <button className="flex-1 px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 border-b-2 border-white text-center font-nexa font-bold text-[16px] sm:text-[18px] md:text-[20px] transition-colors hover:bg-white/5">
                    More details
                  </button>
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className="flex-1 px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 bg-[#FF9923] rounded-[20px] sm:rounded-[24px] md:rounded-[32px] shadow text-white font-nexa font-bold text-[16px] sm:text-[18px] md:text-[20px] disabled:opacity-60 transition-all hover:bg-[#e68a1f] hover:scale-[1.02]"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
