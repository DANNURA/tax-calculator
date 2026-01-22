import React, { useEffect, useState } from "react";
import { fetchProducts } from "./api/productApi";
import { calculateVAT } from "./utils/vatCalculator";

export default function App() {
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [customItems, setCustomItems] = useState([]);
  const [newItemName, setNewItemName] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [error, setError] = useState("");
  const [vat, setVat] = useState(null);
  const [total, setTotal] = useState(null);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch products");
      });
  }, []);

  // Add selected product
  const handleSelectProduct = (e) => {
    const id = e.target.value; // keep as string
    if (!id) return;

    const product = products.find((p) => p.id.toString() === id); // match string
    if (product && !selectedProducts.some((p) => p.id.toString() === id)) {
      setSelectedProducts([
        ...selectedProducts,
        { ...product, price: Number(product.price) }, // ensure numeric price
      ]);
    }
  };

  // Remove selected product
  const removeSelectedProduct = (id) => {
    setSelectedProducts(selectedProducts.filter((p) => p.id !== id));
  };

  // Add custom item
  const addCustomItem = () => {
    if (!newItemName || !newItemPrice) {
      setError("Please enter valid name and price");
      return;
    }
    setCustomItems([
      ...customItems,
      { id: Date.now(), name: newItemName, price: Number(newItemPrice) },
    ]);
    setNewItemName("");
    setNewItemPrice("");
    setError("");
  };

  // Remove custom item
  const removeCustomItem = (id) => {
    setCustomItems(customItems.filter((item) => item.id !== id));
  };

  // Calculate VAT
  const handleCalculateVAT = () => {
    const subtotal =
      selectedProducts.reduce((sum, i) => sum + Number(i.price), 0) +
      customItems.reduce((sum, i) => sum + Number(i.price), 0);

    if (subtotal === 0) {
      setError(
        "Please select a product or add a custom item before calculating VAT"
      );
      setVat(null);
      setTotal(null);
      return;
    }

    setError(""); // clear previous errors

    const { vat: calculatedVat, total: totalWithVat } = calculateVAT(subtotal);
    setVat(calculatedVat);
    setTotal(totalWithVat);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>VAT Calculator</h1>

      {/* Selectable Products */}
      <div style={{ marginBottom: "2rem" }}>
        <h2>Selectable Products</h2>
        <select onChange={handleSelectProduct} defaultValue="">
          <option value="">-- Select product --</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} – ₦{p.price.toFixed(2)}
            </option>
          ))}
        </select>

        <ul>
          {selectedProducts.map((p) => (
            <li
              key={p.id}
              style={{ display: "flex", gap: "1rem", alignItems: "center" }}
            >
              <span>
                {p.name} – ₦{p.price.toFixed(2)}
              </span>
              <button
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() => removeSelectedProduct(p.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Custom Items */}
      <div style={{ marginBottom: "2rem" }}>
        <h2>Custom Items</h2>
        {customItems.map((item) => (
          <div
            key={item.id}
            style={{ display: "flex", gap: "1rem", alignItems: "center" }}
          >
            <span>
              {item.name} – ₦{item.price.toFixed(2)}
            </span>
            <button
              style={{
                background: "red",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
              onClick={() => removeCustomItem(item.id)}
            >
              Remove
            </button>
          </div>
        ))}

        <input
          type="text"
          placeholder="Item Name"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={newItemPrice}
          onChange={(e) => setNewItemPrice(e.target.value)}
        />
        <button onClick={addCustomItem}>Add Item</button>
      </div>

      {/* Calculate VAT */}
      <button onClick={handleCalculateVAT}>Calculate VAT</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {vat != null && total != null && (
        <div style={{ marginTop: "1rem" }}>
          <p>VAT (7.5%): ₦{vat.toFixed(2)}</p>
          <p>Total Payable: ₦{total.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}
