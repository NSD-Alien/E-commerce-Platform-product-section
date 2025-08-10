import React from "react";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { formatPrice } from "../utils/helpers";

const CartModal = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  getCartTotal,
  getCartSubtotal,
  getTotalSavings,
}) => {
  if (!isOpen) return null;

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity === 0) {
      onRemoveItem(productId);
    } else {
      onUpdateQuantity(productId, newQuantity);
    }
  };

  const subtotal = getCartSubtotal();
  const total = getCartTotal();
  const savings = getTotalSavings();
  const shipping = 5.99;

  return (
    <div className="fixed inset-0  z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4">
      {/* Outer gradient frame */}
      <div className="w-full left-2 max-w-md rounded-[28px] p-4 sm:p-5 bg-gradient-to-br from-fuchsia-500 via-pink-600 to-purple-700 shadow-2xl">
        {/* Inner modal */}
        <div className="relative rounded-2xl bg-gradient-to-b from-[#2b1841] to-[#1e1232] text-white  overflow-hidden">
          {/* Header */}
          <div className="relative  px-5 pt-5 pb-3">
            <button
              onClick={onClose}
              className="absolute left-3 top-3 p-2 rounded-full hover:bg-white/10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-center text-lg font-semibold">Total Item</h2>
            <div className="mt-3 h-px w-full bg-white/15" />
          </div>

          {cart.length === 0 ? (
            /* Empty Cart */
            <div className="px-6 pb-8 pt-2 text-center flex flex-col items-center">
              {/* Gradient box illustration */}
              <div className="mt-2  mb-6 ">
                <div className="relative w-52 h-36 mx-auto">
                  {/* box body */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-44 h-28 rounded-md bg-gradient-to-br from-fuchsia-500 via-pink-500 to-purple-600 shadow-[0_20px_40px_rgba(0,0,0,0.35)]" />
                  {/* box lid */}
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-48 h-10 rounded-md bg-gradient-to-r from-pink-300 via-violet-300 to-fuchsia-400 shadow-[0_10px_20px_rgba(0,0,0,0.25)]" />
                </div>
              </div>

              <h3 className="text-xl font-bold tracking-wide">
                <span className="text-white/90">YOUR BAG </span>
                <span className="bg-gradient-to-r from-pink-400 to-fuchsia-500 bg-clip-text text-transparent">
                  IS EMPTY
                </span>
              </h3>
              <p className="mt-2 text-sm text-white/70">Let's Fill It Up!</p>

              <button
                onClick={onClose}
                className="mt-8 w-full bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-semibold py-3 rounded-xl shadow-lg"
              >
                ORDER NOW
              </button>

              <div className="mt-10 text-xs text-white/60 flex flex-col items-center gap-2">
                <span>Welcome to</span>
                <img
                  src="/src/assets/logo.png"
                  alt="HIGH Zalvance Logo"
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="max-h-[55vh] overflow-y-auto px-4 pb-4">
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="bg-white/5 rounded-lg p-4">
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-700 to-purple-800 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1">
                          <h4 className="font-semibold text-white mb-1">
                            {item.name}
                          </h4>
                          <p className="text-xs text-white/60 mb-2">
                            {item.category}
                          </p>

                          <div className="flex items-center justify-between">
                            {/* Price */}
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-pink-300">
                                ${formatPrice(item.price)}
                              </span>
                              {item.originalPrice > item.price && (
                                <span className="text-xs text-white/50 line-through">
                                  ${formatPrice(item.originalPrice)}
                                </span>
                              )}
                            </div>

                            {/* Remove Button */}
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="p-1 text-red-400 hover:bg-red-400/10 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 mt-3">
                            <span className="text-sm text-white/70">Qty:</span>
                            <div className="flex items-center bg-white/10 border border-white/10 rounded">
                              <button
                                onClick={() =>
                                  handleQuantityChange(
                                    item.id,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1 hover:bg-white/10 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 py-1 font-semibold text-sm">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  handleQuantityChange(
                                    item.id,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1 hover:bg-white/10 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-white ml-auto">
                              ${formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Clear Cart Button */}
                  {cart.length > 0 && (
                    <button
                      onClick={onClearCart}
                      className="w-full mt-4 text-red-400 hover:bg-red-400/10 py-2 rounded-lg font-medium transition-colors"
                    >
                      Clear Cart
                    </button>
                  )}
                </div>
              </div>

              {/* Cart Summary */}
              <div className="border-t border-white/10 p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-white/80">
                    <span>Subtotal:</span>
                    <span>${formatPrice(subtotal)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-sm text-green-400">
                      <span>Savings:</span>
                      <span>-${formatPrice(savings)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm text-white/80">
                    <span>Shipping:</span>
                    <span>${formatPrice(shipping)}</span>
                  </div>
                  <div className="border-t border-white/10 pt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span>${formatPrice(total + shipping)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <button className="w-full bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white py-3 px-6 rounded-xl font-semibold text-lg transition-colors">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartModal;
