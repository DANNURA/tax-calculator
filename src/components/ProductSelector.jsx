import React from "react";

export default function ProductSelector({ products, onSelect }) {
  return (
    <div>
      <select 
        onChange={(e) => {
          const product = products.find(p => p.id === parseInt(e.target.value));
          if (product && onSelect) onSelect(product.price, product.name);
        }}
        style={{ width: "100%", padding: "8px" }}
      >
        <option value="">Select a product</option>
        {products.map(product => (
          <option key={product.id} value={product.id}>
            {product.name} - ₦{product.price}
          </option>
        ))}
      </select>
    </div>
  );
}