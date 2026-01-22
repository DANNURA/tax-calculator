// Pure utility functions - no JSX, no React
export const calculateVAT = (price, vatRate = 7.5) => {
  if (price < 0 || isNaN(price)) {
    throw new Error("Enter a valid price");
  }

  // If price is 0, return 0 VAT and total
  if (price === 0) {
    return { vat: 0, total: 0 };
  }

  const vat = (price * vatRate) / 100;
  return { 
    vat: parseFloat(vat.toFixed(2)), 
    total: parseFloat((price + vat).toFixed(2)) 
  };
};
