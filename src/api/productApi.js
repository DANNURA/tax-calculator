import { fetchJson } from "./apiClient";

export const fetchProducts = async () => fetchJson("/products");

export const calculateVat = async (price) =>
  fetchJson("/tax/calculate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ price }),
  });
