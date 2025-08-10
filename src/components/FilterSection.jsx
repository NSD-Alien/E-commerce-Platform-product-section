import React from "react";
import { Grid3X3, Settings, Filter, X } from "lucide-react";

const FilterSection = ({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  selectedFilters,
  onFilterToggle,
  onClearFilters,
  filterOptions,
  isOpen,
  onClose,
}) => {
  return (
    <div
      className={`${
        isOpen ? "block" : "hidden"
      } md:block w-80  bg-transparent rounded-2xl p-10 shadow-2xl min-h-[800px]`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-(22px) w-full">
        <h2 className="text-white text-xl font-medium">Filter</h2>

        <div className="w-24 h-10 p-4 bg-purple-200 rounded-md inline-flex justify-center items-center gap-2.5">
          <button
            onClick={onClearFilters}
            className="justify-center text-purple-600 text-sm font-normal font-popping capitalize leading-none tracking-wide hover:bg-[#A78BFA] transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/20 mb-12"></div>

      {/* Category Section */}
      <div className="space-y-8 mb-12 w-full">
        <div className="flex items-center gap-3 mb-8 w-full">
          <div className="p-2 bg-purple-600/20 rounded-lg">
            <Grid3X3 className="text-purple-400 w-5 h-5" />
          </div>
          <span className="text-lg text-white font-poppins">Category</span>
        </div>
        <div className=" m-2 bg-[#4f415f] rounded-sm p-4 overflow-hidden">
          {categories
            .filter((cat) => cat.name !== "all")
            .map((category, idx, arr) => {
              const isActive = selectedCategory === category.name;
              return (
                <button
                  key={category.name}
                  onClick={() => onCategoryChange(category.name)}
                  className={`w-full flex justify-between items-center px-4 py-3 transition-colors duration-200 ${
                    isActive
                      ? "bg-purple-600/20 text-white"
                      : "text-gray-300 hover:bg-purple-600/10 hover:text-white"
                  }`}
                >
                  <span className="text-base font-medium">
                    {category.label}
                  </span>
                  <span className="px-2 py-1 rounded bg-gray-300 text-gray-700 text-xs font-medium">
                    {category.count}
                  </span>
                </button>
              );
            })}
        </div>
      </div>

      {/* Price Section */}
      <div className="space-y-8 mb-12 w-full">
        <div className="flex items-center gap-3 mb-8 w-full">
          <div className="p-2 bg-purple-600/20 rounded-lg">
            <Settings className="text-purple-400 w-5 h-5" />
          </div>
          <span className="text-lg text-white font-semibold font-poppins">
            Price Range
          </span>
        </div>
        <div className=" rounded-xl p-8  overflow-hidden price-range-container">
          <div className="text-white/80 text-sm flex justify-between mb-8 w-full">
            <span className="font-medium">${priceRange[0]}</span>
            <span className="font-medium">${priceRange[1]}</span>
          </div>

          {/* Dual Range Slider */}
          <div className="mb-8 w-full">
            <label className="block text-white/70 text-xs font-medium mb-6 w-full">
              Price Range
            </label>
            <div className="dual-range-slider w-full">
              {/* Track Background */}
              <div className="range-track w-full"></div>

              {/* Min Thumb */}
              <input
                type="range"
                min="0"
                max="50"
                value={priceRange[0]}
                onChange={(e) => {
                  const min = parseInt(e.target.value);
                  const max = Math.max(min, priceRange[1]);
                  onPriceRangeChange([min, max]);
                }}
                className="z-10 w-full"
              />

              {/* Max Thumb */}
              <input
                type="range"
                min="0"
                max="50"
                value={priceRange[1]}
                onChange={(e) => {
                  const max = parseInt(e.target.value);
                  const min = Math.min(priceRange[0], max);
                  onPriceRangeChange([min, max]);
                }}
                className="z-20 w-full"
              />

              {/* Active Range Fill */}
              <div
                className="range-fill"
                style={{
                  left: `${(priceRange[0] / 50) * 100}%`,
                  width: `${((priceRange[1] - priceRange[0]) / 50) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Sections */}
      {["flavor", "strain", "scent"].map((section, index) => (
        <div
          key={section}
          className={`space-y-8 ${index < 2 ? "mb-12" : ""} w-full`}
        >
          <div className="flex items-center gap-3 mb-8 w-full">
            <div className="p-2 bg-purple-600/20 rounded-lg">
              <Settings className="text-purple-400 w-5 h-5" />
            </div>
            <span className="text-lg text-white font-semibold font-poppins capitalize">
              {section}
            </span>
          </div>
          <div className=" rounded-xl p-8  space-y-5">
            {filterOptions[section].map((option) => (
              <label
                key={option}
                className="flex items-center gap-3 cursor-pointer group py-2 w-full"
              >
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={
                      selectedFilters[section]?.includes(option) || false
                    }
                    onChange={() => onFilterToggle(section, option)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 transition-all duration-300 flex items-center justify-center ${
                      selectedFilters[section]?.includes(option)
                        ? "bg-white border-white"
                        : "border-white group-hover:border-purple-300"
                    }`}
                  >
                    {selectedFilters[section]?.includes(option) && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                </div>
                <span
                  className={`text-sm transition-colors duration-300 flex-1 ${
                    selectedFilters[section]?.includes(option)
                      ? "text-white font-medium"
                      : "text-gray-300 group-hover:text-white"
                  }`}
                >
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}

      {/* Mobile Apply Button */}
      <div className="md:hidden mt-12 w-full">
        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSection;
