import React, { useEffect, useState } from "react";
import { ApiClientError } from "./api/apiClient";
import { calculateVat, fetchProducts } from "./api/productApi";
import VatResult from "./components/VatResult";

export default function App() {
  const [products, setProducts] = useState([]);
  const [selectedProductName, setSelectedProductName] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [error, setError] = useState("");
  const [vat, setVat] = useState(null);
  const [total, setTotal] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);

      try {
        const data = await fetchProducts();
        setProducts(data);
        setError("");
      } catch (fetchError) {
        console.error(fetchError);
        setError(
          fetchError instanceof ApiClientError
            ? fetchError.message
            : "Failed to fetch products",
        );
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleSelectProduct = (event) => {
    const productName = event.target.value;
    setSelectedProductName(productName);

    const selectedProduct = products.find((product) => product.name === productName);
    if (!selectedProduct) {
      return;
    }

    setPrice(String(selectedProduct.price));
    setVat(null);
    setTotal(null);
    setError("");
  };

  const handleManualPriceChange = (event) => {
    setPrice(event.target.value);
    setSelectedProductName("");
    setVat(null);
    setTotal(null);
    setError("");
  };

  const handleCalculateVat = async () => {
    const trimmedPrice = price.trim();
    const numericPrice = Number(trimmedPrice);

    if (!trimmedPrice) {
      setError("Price is required");
      setVat(null);
      setTotal(null);
      return;
    }

    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setError("Price must be greater than zero");
      setVat(null);
      setTotal(null);
      return;
    }

    setCalculating(true);
    setError("");

    try {
      const result = await calculateVat(numericPrice);
      setVat(result.vat);
      setTotal(result.total);
    } catch (calculationError) {
      console.error(calculationError);
      setError(
        calculationError instanceof ApiClientError
          ? calculationError.message
          : "Failed to calculate VAT",
      );
      setVat(null);
      setTotal(null);
    } finally {
      setCalculating(false);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>VAT Calculator</h1>

      <div style={{ marginBottom: "1.5rem" }}>
        <h2>Products</h2>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <select onChange={handleSelectProduct} value={selectedProductName}>
            <option value="">-- Select product --</option>
            {products.map((product) => (
              <option key={product.name} value={product.name}>
                {product.name} - N{Number(product.price).toFixed(2)}
              </option>
            ))}
          </select>
        )}
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        <h2>Manual Input</h2>
        <input
          type="number"
          placeholder="Enter custom price"
          value={price}
          onChange={handleManualPriceChange}
          min="0"
          step="0.01"
        />
        <p>Entering a custom price overrides the selected product price.</p>
      </div>

      <button onClick={handleCalculateVat} disabled={loading || calculating}>
        {calculating ? "Calculating..." : "Calculate VAT"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <VatResult vat={vat} total={total} />
    </div>
  );
}
