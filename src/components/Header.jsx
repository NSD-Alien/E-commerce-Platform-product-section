import React, { useState } from "react";
import { Search, ShoppingCart, Menu } from "lucide-react";
import logo from "../assets/logo.png";

const Header = ({
  cartCount,
  onCartClick,
  onMenuClick,
  searchTerm,
  onSearchChange,
}) => {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="text-white top-0 left-0 right-0 z-50">
      <div className="w-full rounded-3xl bg-gradient-to-r from-[rgba(31,19,44,0.95)] to-[rgba(45,28,64,0.95)] backdrop-blur-2xl border border-[#A67FD0]/50 overflow-hidden shadow-2xl">
        {/* Top notice bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-3 border-b border-[#A67FD0]/30 h-14">
          <div className="flex items-center gap-3 font-poppins font-semibold tracking-wide text-sm">
            <div className="w-3 h-1 " />
            <span className="text-white/90">
              Delivering Across Long Island!
            </span>
          </div>
          <div className="hidden  sm:flex items-center  gap-5 text-white/80">
            <i className="fab fa-twitter text-base hover:text-purple-400 transition-colors duration-300 cursor-pointer" />
            <i className="fab fa-facebook-f text-base hover:text-purple-400 transition-colors duration-300 cursor-pointer" />
            <i className="fab fa-instagram text-base hover:text-purple-400 transition-colors duration-300 cursor-pointer" />
            <i className="fab fa-youtube text-base hover:text-purple-400 transition-colors duration-300 cursor-pointer" />
          </div>
        </div>

        {/* Main bar */}
        <div className="flex items-center justify-between px-8 py-4 gap-8">
          {/* Logo */}
          <div className="relative w-48 h-14">
            <div className="absolute -left-2 -top-1 w-32 h-14 rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C7A1EF] to-[#6C5089] blur-xl opacity-70" />
            <img
              src={logo}
              alt="High Zalerance"
              className="relative w-32 h-14 object-contain"
            />
          </div>

          {/* Nav */}
          <nav className="hidden lg:flex flex-1 min-w-[500px] items-center justify-center gap-6">
            {["Home", "Product", "Whole-Sale", "Offer", "About", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="px-5 py-6 text-white font-nexa font-bold text-lg hover:text-purple-300 transition-all duration-300 relative group"
                >
                  {item}

                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </a>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-3 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-110"
            >
              <Search className="w-5 h-5" />
            </button>
            <div className="w-px h-8 bg-white/20 hidden sm:block" />
            <button
              onClick={onCartClick}
              className="relative p-3 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-110"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs leading-[20px] font-bold rounded-full w-6 h-6 text-center shadow-lg animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={onMenuClick}
              className="lg:hidden p-3 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-110"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {showSearch && (
        <div className="mt-3 rounded-2xl bg-gradient-to-r from-[rgba(31,19,44,0.95)] to-[rgba(45,28,64,0.95)] backdrop-blur-2xl border border-[#A67FD0]/50 p-5 shadow-2xl animate-slide-up">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-4 pl-14 text-white placeholder-white/70 focus:ring-2 focus:ring-purple-400 focus:border-transparent focus:bg-white/15 transition-all duration-300"
              autoFocus
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-white/70" />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
