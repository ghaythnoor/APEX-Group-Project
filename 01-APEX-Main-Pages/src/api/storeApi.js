export async function getProducts() {
  const response = await fetch("/api/products");
  if (!response.ok) throw new Error("API request failed.");
  return response.json();
}

export async function getCategories() {
  const response = await fetch("/api/categories");
  if (!response.ok) throw new Error("API request failed.");
  return response.json();
}

export async function getWishlist(userEmail) {
  const response = await fetch(`/api/wishlist?userEmail=${encodeURIComponent(userEmail)}`);
  if (!response.ok) throw new Error("API request failed.");
  return response.json();
}

export async function addWishlistItem(item) {
  const response = await fetch("/api/wishlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item)
  });
  if (!response.ok) throw new Error("API request failed.");
  return response.json();
}

export async function deleteWishlistItem(id) {
  const response = await fetch(`/api/wishlist/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Could not remove saved product.");
}
