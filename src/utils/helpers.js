export const formatPrice = (price) => {
  if (!price || isNaN(price) || price < 0) return "0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
};

export const calculateDiscount = (originalPrice, currentPrice) => {
  if (
    !originalPrice ||
    !currentPrice ||
    originalPrice <= currentPrice ||
    originalPrice <= 0 ||
    currentPrice < 0
  )
    return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

export const debounce = (func, wait) => {
  if (typeof func !== "function" || typeof wait !== "number" || wait < 0) {
    throw new Error("debounce requires a function and a positive number");
  }

  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const truncateText = (text, maxLength = 100) => {
  if (!text || typeof text !== "string" || maxLength <= 0) return text || "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

export const isValidPrice = (price) => {
  return price && !isNaN(price) && price >= 0;
};
