import React, { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import ProductCard from "./components/ProductCard.jsx";
import FilterSection from "./components/FilterSection.jsx";
import ProductModal from "./components/ProductModal.jsx";
import CartModal from "./components/CartModal.jsx";
import { Search, SlidersHorizontal } from "lucide-react";
import { mockProducts, categories, filterOptions } from "./data/products";
import { useCart } from "./hooks/useCart";
import { debounce } from "./utils/helpers";
import topBg from "./assets/top.jpg";

const App = () => {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================
  const [products] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showMobileSort, setShowMobileSort] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [selectedFilters, setSelectedFilters] = useState({
    flavor: [],
    strain: [],
    scent: [],
  });

  // ============================================================================
  // CART MANAGEMENT
  // ============================================================================
  const {
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartCount,
    getCartTotal,
    getCartSubtotal,
    getTotalSavings,
  } = useCart();

  // ============================================================================
  // EFFECTS & EVENT LISTENERS
  // ============================================================================

  // Close mobile sort dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showMobileSort && !event.target.closest(".mobile-sort-dropdown")) {
        setShowMobileSort(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showMobileSort]);

  // Filter and Search Logic
  useEffect(() => {
    const filterAndSortProducts = () => {
      let filtered = [...products];

      // Search filter
      if (searchTerm.trim()) {
        const searchLower = searchTerm.toLowerCase().trim();
        filtered = filtered.filter(
          (product) =>
            product.name.toLowerCase().includes(searchLower) ||
            product.category.toLowerCase().includes(searchLower) ||
            product.description.toLowerCase().includes(searchLower) ||
            product.strain.toLowerCase().includes(searchLower) ||
            product.flavor.toLowerCase().includes(searchLower)
        );
      }

      // Category filter
      if (selectedCategory !== "all") {
        filtered = filtered.filter(
          (product) => product.category === selectedCategory
        );
      }

      // Price filter
      filtered = filtered.filter(
        (product) =>
          product.price >= priceRange[0] && product.price <= priceRange[1]
      );

      // Flavor, strain, scent filters
      ["flavor", "strain", "scent"].forEach((filterType) => {
        if (selectedFilters[filterType]?.length > 0) {
          filtered = filtered.filter((product) =>
            selectedFilters[filterType].includes(product[filterType])
          );
        }
      });

      // Sort products
      switch (sortBy) {
        case "name-asc":
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "name-desc":
          filtered.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case "price-low":
          filtered.sort((a, b) => a.price - b.price);
          break;
        case "price-high":
          filtered.sort((a, b) => b.price - a.price);
          break;
        default:
          // Default sorting by featured/newest
          break;
      }

      setFilteredProducts(filtered);
    };

    const debouncedFilter = debounce(filterAndSortProducts, 300);
    debouncedFilter();
  }, [
    searchTerm,
    selectedCategory,
    sortBy,
    priceRange,
    selectedFilters,
    products,
  ]);

  // ============================================================================
  // FILTER MANAGEMENT
  // ============================================================================

  const toggleFilter = (filterType, value) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [filterType]: prev[filterType].includes(value)
        ? prev[filterType].filter((item) => item !== value)
        : [...prev[filterType], value],
    }));
  };

  const clearAllFilters = () => {
    setSelectedFilters({ flavor: [], strain: [], scent: [] });
    setSelectedCategory("all");
    setPriceRange([0, 100]);
    setSearchTerm("");
    setSortBy("default");
  };

  // ============================================================================
  // EVENT HANDLERS
  // ============================================================================

  const handleProductView = (product) => {
    setSelectedProduct(product);
  };

  const handleAddToCart = (product, quantity = 1) => {
    addToCart(product, quantity);
  };

  // ============================================================================
  // RENDER METHODS
  // ============================================================================

  // Desktop Sidebar Filters
  const renderDesktopFilters = () => (
    <div className="hidden lg:block w-80 flex-shrink-0">
      <div className="sticky  top-24">
        <FilterSection
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          selectedFilters={selectedFilters}
          onFilterToggle={toggleFilter}
          onClearFilters={clearAllFilters}
          filterOptions={filterOptions}
          isOpen={true}
          onClose={() => setShowFilters(false)}
        />
      </div>
    </div>
  );

  // Mobile Filter Overlay
  const renderMobileFilters = () =>
    showFilters && (
      <div className="fixed inset-0 z-50 lg:hidden">
        <div
          className="fixed inset-0 bg-black bg-opacity-50"
          onClick={() => setShowFilters(false)}
        />
        <div className="fixed inset-y-0 left-0 w-80 bg-gray-900">
          <FilterSection
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            selectedFilters={selectedFilters}
            onFilterToggle={toggleFilter}
            onClearFilters={clearAllFilters}
            filterOptions={filterOptions}
            isOpen={showFilters}
            onClose={() => setShowFilters(false)}
          />
        </div>
      </div>
    );

  // Mobile Filter Button
  const renderMobileFilterButton = () => (
    <button
      onClick={() => setShowFilters(true)}
      className="lg:hidden bg-white/10 backdrop-blur-sm text-white px-4 py-3 rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center gap-3 border border-white/20"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707v4.586l-4-2v-2.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
        />
      </svg>
      <span className="font-medium">Filters</span>
    </button>
  );

  // Mobile Search Component
  const renderMobileSearch = () => (
    <div className="lg:hidden flex-1">
      {showMobileSearch ? (
        <div className="relative flex items-center gap-3">
          <input
            type="text"
            placeholder="Search Here"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 pl-12 text-white placeholder-white/70 focus:ring-2 focus:ring-purple-400 focus:border-transparent"
            autoFocus
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70" />
          <button
            className="text-sm text-white/80 px-3 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
            onClick={() => setShowMobileSearch(false)}
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-3 hover:bg-white/20 transition-all duration-300"
          onClick={() => setShowMobileSearch(true)}
          aria-label="Open search"
        >
          <Search className="w-5 h-5" />
          <span className="text-sm font-medium">Search</span>
        </button>
      )}
    </div>
  );

  // Mobile Sort Component
  const renderMobileSort = () => (
    <div className="lg:hidden relative mobile-sort-dropdown">
      <button
        className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-3 hover:bg-white/20 transition-all duration-300"
        onClick={() => setShowMobileSort(!showMobileSort)}
        aria-label="Open sort"
      >
        <SlidersHorizontal className="w-5 h-5" />
        <span className="text-sm font-medium">Sort</span>
      </button>

      {showMobileSort && (
        <div className="absolute top-full right-0 mt-3 w-48 bg-white rounded-xl shadow-2xl border border-gray-200 z-50">
          <div className="p-4">
            <label className="block mb-3 text-sm text-gray-700 font-medium">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setShowMobileSort(false);
              }}
              className="w-full bg-gray-50 text-gray-900 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            >
              <option value="default">Default sorting</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );

  // Desktop Search and Sort
  const renderDesktopControls = () => (
    <div className="hidden lg:flex items-center gap-6">
      <div className="w-[453px] px-4 py-3 border-b border-white inline-flex justify-start items-center gap-4 bg-transparent">
        <div className="inline-flex flex-col justify-center items-center">
          <div className="w-4 h-4  outline-offset-[-1px] outline-white flex items-center justify-center">
            <Search className="w-3 h-3 text-white" />
          </div>
        </div>
        <input
          type="text"
          placeholder="Search Here"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent border-none outline-none text-white text-sm font-normal font-['Mona_Sans'] leading-tight tracking-wide placeholder-white/70 flex-1"
        />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-white">Sort By :</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className=" text-white rounded-md px-8 py-6 focus:ring-2 focus:ring-purple-500 focus:border-transparent w-48 border-1 focus:outline-none"
        >
          <option value="default">Default sorting</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
    </div>
  );

  // Product Grid
  const renderProductGrid = () =>
    filteredProducts.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            onView={() => handleProductView(product)}
            onAddToCart={handleAddToCart}
            colorIndex={index}
          />
        ))}
      </div>
    ) : (
      <div className="text-center py-20">
        <div className="text-8xl mb-6">🔍</div>
        <h3 className="text-3xl font-semibold text-white mb-4">
          No products found
        </h3>
        <p className="text-gray-300 mb-8 text-lg max-w-md mx-auto">
          We couldn't find any products matching your current filters. Try
          adjusting your search criteria.
        </p>
        <button
          onClick={clearAllFilters}
          className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 px-8 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Clear All Filters
        </button>
      </div>
    );

  // Load More Button
  const renderLoadMoreButton = () =>
    filteredProducts.length > 0 &&
    filteredProducts.length >= 12 && (
      <div className="text-center mt-16">
        <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-4 px-10 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
          Load More Products
        </button>
      </div>
    );

  // Mobile Search Sheet
  const renderMobileSearchSheet = () =>
    showMobileSearch && (
      <div className="fixed inset-0 z-50 lg:hidden">
        <div
          className="absolute inset-0 bg-black/60"
          onClick={() => setShowMobileSearch(false)}
        />
        <div className="absolute bottom-0 left-0 right-0 bg-[#1f1330] border-t border-white/10 rounded-t-2xl p-5 space-y-5">
          <div className="h-1.5 w-12 bg-white/30 rounded-full mx-auto" />
          <div className="relative">
            <input
              type="text"
              placeholder="Search Here"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 pl-10 text-white placeholder-white/70 focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              autoFocus
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70" />
            <button
              className="text-sm text-white/80 px-2 py-1"
              onClick={() => setShowMobileSearch(false)}
            >
              Cancel
            </button>
          </div>
          <button
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg"
            onClick={() => setShowMobileSearch(false)}
          >
            Done
          </button>
        </div>
      </div>
    );

  // ============================================================================
  // MAIN RENDER
  // ============================================================================

  return (
    <div className="min-h-screen w-full max-w-[1440px] mx-auto px-4 sm:px-5 lg:px-6 xl:px-8 overflow-x-hidden">
      {/* Header - Fixed Position */}
      <div className="fixed top-4 left-2 right-2 z-50 bg-transparent">
        <Header
          cartCount={getCartCount()}
          onCartClick={() => setShowCart(true)}
          onMenuClick={() => setShowFilters(!showFilters)}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      </div>

      {/* Hero Section - Responsive Design */}
      <section
        className="text-white text-center relative bg-cover bg-center bg-no-repeat min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(45, 28, 64, 0.8), rgba(45, 28, 64, 0.6)), url(${topBg})`,
        }}
      >
        <div className="w-full relative z-10 pt-20 sm:pt-24 lg:pt-28">
          {/* Main CTA Button - Responsive Typography */}
          <div className="text-white font-vanity font-bold py-4 px-8 sm:px-10 lg:px-12 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
            SHOP NOW
          </div>

          {/* Additional Info - Responsive Layout */}
          <div className="text-center px-4">
            <p className="text-poppins text-sm sm:text-base lg:text-lg opacity-90 mb-2">
              Kinggoflangisland | Danieljean56 | Dylanbriscoee Tibby.D
            </p>
            <span className="text-xs sm:text-sm text-poppins text-orange-400">
              + Celebrity Guest
            </span>
          </div>
        </div>
      </section>

      {/* Visual Separator */}
      <div className="h-12 sm:h-16 lg:h-20" />

      {/* Main Content - Responsive Layout */}
      <main className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 xl:gap-12">
            {/* Desktop Sidebar Filters */}
            {renderDesktopFilters()}

            {/* Mobile Filter Overlay */}
            {renderMobileFilters()}

            {/* Products Section */}
            <div className="flex-1 lg:ml-0">
              {/* Product Header - Responsive Design */}
              <div className=" p-4 sm:p-6 mb-6 sm:mb-8 ">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
                  {/* Left Section - Mobile Filter Button & Item Count */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    {renderMobileFilterButton()}

                    {/* Item Count  */}
                    <div className="text-center sm:text-left">
                      <p className=" sm:text-xl font-semibold text-white">
                        <span className="text-sm">
                          {filteredProducts.length} items found
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Right Section - Search and Sort Controls */}
                  <div className="flex items-center gap-3 sm:gap-4 w-full lg:w-auto justify-end">
                    {/* Mobile Search */}
                    {renderMobileSearch()}

                    {/* Mobile Sort */}
                    {renderMobileSort()}

                    {/* Desktop Controls */}
                    {renderDesktopControls()}
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              {renderProductGrid()}

              {/* Load More Button */}
              {renderLoadMoreButton()}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Search Sheet */}
      {renderMobileSearchSheet()}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Modal */}
      <CartModal
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        cart={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        getCartTotal={getCartTotal}
        getCartSubtotal={getCartSubtotal}
        getTotalSavings={getTotalSavings}
      />
    </div>
  );
};

export default App;
