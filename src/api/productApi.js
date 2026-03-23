export const fetchProducts = async () => {
  const baseUrl =
    import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";
  const response = await fetch(`${baseUrl}/products`);
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  return response.json();
};
